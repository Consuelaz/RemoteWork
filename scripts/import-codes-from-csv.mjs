#!/usr/bin/env node
/**
 * 从已生成的兑换码 CSV 导入到 Supabase（不重新生成码）。
 *
 * 用法：
 *   node scripts/import-codes-from-csv.mjs supabase/codes-YEAR2026.csv
 *
 * 依赖：.env.local 里的 SUPABASE_URL / SERVICE_ROLE_KEY（RLS 表只有 service_role 能写）。
 * 特性：先按 code 去重查库（避免重复导入），再分批 insert，最后校验数量。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

// ── 读 .env.local ──
function loadEnv() {
  const env = {};
  const p = path.join(ROOT, '.env.local');
  if (!fs.existsSync(p)) return env;
  for (const line of fs.readFileSync(p, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)$/);
    if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, '').trim();
  }
  return env;
}
const env = loadEnv();
const BASE = env.SUPABASE_URL;
const KEY = env.SERVICE_ROLE_KEY;
if (!BASE || !KEY) {
  console.error('❌ .env.local 缺少 SUPABASE_URL 或 SERVICE_ROLE_KEY');
  process.exit(1);
}

// ── 读 CSV ──
const csvPath = process.argv[2] || path.join(ROOT, 'supabase', 'codes-YEAR2026.csv');
if (!fs.existsSync(csvPath)) {
  console.error(`❌ 找不到 CSV: ${csvPath}`);
  process.exit(1);
}
function parseCSV(text) {
  const rows = [];
  let row = [], field = '', inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; } else inQuotes = false;
      } else field += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
    else if (c !== '\r') field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows;
}
const rows = parseCSV(fs.readFileSync(csvPath, 'utf8'));
const header = rows[0];
const ix = (name) => header.indexOf(name);
const payload = rows.slice(1).filter(r => (r[ix('code')] || '').trim()).map(r => ({
  code: r[ix('code')].trim(),
  plan: (r[ix('plan')] || 'yearly').trim(),
  duration_days: parseInt(r[ix('duration_days')] || '365', 10),
  batch: (r[ix('batch')] || '').trim(),
  status: (r[ix('status')] || 'unused').trim(),
  expires_at: r[ix('expires_at')]?.trim() ? r[ix('expires_at')].trim() : null,
}));
console.log(`CSV 读取 ${payload.length} 个兑换码（批次 ${payload[0]?.batch}）`);

const H = { apikey: KEY, Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' };

// ── 查库中已有，避免重复导入 ──
const batch = payload[0]?.batch || '';
const existRes = await fetch(`${BASE}/rest/v1/redeem_codes?select=code&batch=eq.${encodeURIComponent(batch)}`, { headers: H });
if (!existRes.ok) {
  console.error('❌ 查询已有兑换码失败:', existRes.status, await existRes.text());
  process.exit(1);
}
const existing = new Set((await existRes.json()).map(r => r.code));
const toInsert = payload.filter(p => !existing.has(p.code));
console.log(`库中已有 ${existing.size} 个，待导入 ${toInsert.length} 个`);
if (!toInsert.length) {
  console.log('✅ 无需导入，全部已存在');
  process.exit(0);
}

// ── 分批 insert ──
const CHUNK = 200;
let ok = 0;
for (let i = 0; i < toInsert.length; i += CHUNK) {
  const chunk = toInsert.slice(i, i + CHUNK);
  const res = await fetch(`${BASE}/rest/v1/redeem_codes`, {
    method: 'POST',
    headers: { ...H, Prefer: 'return=minimal', 'On-Conflict': 'ignore' },
    body: JSON.stringify(chunk),
  });
  if (!res.ok) {
    console.error(`❌ 导入失败（第 ${i / CHUNK + 1} 批）: ${res.status} ${await res.text()}`);
    process.exit(1);
  }
  ok += chunk.length;
}

// ── 校验 ──
const check = await fetch(`${BASE}/rest/v1/redeem_codes?select=code&batch=eq.${encodeURIComponent(batch)}`, { headers: H });
const finalRows = check.ok ? await check.json() : [];
console.log(`\n✅ 已导入 ${ok} 个兑换码`);
console.log(`   校验：库中批次 ${batch} 共 ${finalRows.length} 条`);
