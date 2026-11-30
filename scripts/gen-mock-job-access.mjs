#!/usr/bin/env node
/**
 * 本地开发用：把 supabase/job-access.csv（含真实联系方式，已 gitignore）
 * 转成前端可直接引用的 mock-job-access.js，供本地会员功能测试。
 *
 * ⚠️ 生成的文件含真实联系方式，已被 gitignore，绝不提交、绝不部署。
 * 用法：node scripts/gen-mock-job-access.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const csvPath = path.join(ROOT, 'supabase', 'job-access.csv');
const outPath = path.join(ROOT, 'mock-job-access.js');

if (!fs.existsSync(csvPath)) {
  console.error('❌ 找不到 supabase/job-access.csv');
  process.exit(1);
}

// 解析 CSV（处理引号内的逗号/换行）
function parseCSV(text) {
  const rows = [];
  let row = [], field = '', inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; }
        else inQuotes = false;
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
const idx = { job_id: header.indexOf('job_id'), apply_url: header.indexOf('apply_url'), contact: header.indexOf('contact'), contact_type: header.indexOf('contact_type') };
const map = {};
let count = 0;
for (const r of rows.slice(1)) {
  const id = (r[idx.job_id] || '').trim();
  if (!id) continue;
  map[id] = {
    apply_url: (r[idx.apply_url] || '').trim(),
    contact: (r[idx.contact] || '').trim(),
    contact_type: (r[idx.contact_type] || '').trim(),
  };
  count++;
}

const out = `/* 本地开发 mock 数据 —— 由 scripts/gen-mock-job-access.mjs 从 job-access.csv 生成\n * 含真实联系方式，已 gitignore，绝不提交/部署。仅 localhost 测试用。 */\nwindow.MOCK_JOB_ACCESS = ${JSON.stringify(map, null, 2)};\n`;
fs.writeFileSync(outPath, out, 'utf8');
console.log(`✅ 生成 mock-job-access.js：${count} 条权益数据`);
