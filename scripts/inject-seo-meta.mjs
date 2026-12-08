#!/usr/bin/env node
// ============================================================
// 主页面 SEO meta 注入器（幂等）
// 在 </head> 前注入 description / OG / canonical / JSON-LD，
// 用 <!-- SEO-META-START/END --> 包裹，重复运行会替换而非叠加。
// 用法：node scripts/inject-seo-meta.mjs
// ============================================================
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://remotework.asia';
const START = '<!-- SEO-META-START -->';
const END = '<!-- SEO-META-END -->';

// 统一的站点实体（GEO：实体一致性）
const ORG = {
  '@type': 'Organization',
  '@id': SITE + '/#organization',
  name: 'Junes远程',
  alternateName: 'remotework.asia',
  url: SITE,
  description: '每日更新的远程工作机会聚合平台，收录中国及海外远程岗位与远程公司深度调研。',
  logo: { '@type': 'ImageObject', url: SITE + '/favicon.svg' },
};

const PAGES = [
  {
    file: 'index.html',
    title: 'Junes远程 · 中国远程工作岗位收集平台',
    desc: '每日更新的远程工作岗位平台，收录 3000+ 中国及海外远程岗位，覆盖 AI、开发、产品、设计、运营等方向，另有每日精选内推岗与远程公司深度调研。',
    path: '/',
    extra: {
      '@type': 'WebSite', '@id': SITE + '/#website',
      name: 'Junes远程', url: SITE, publisher: { '@id': SITE + '/#organization' },
      inLanguage: 'zh-CN',
      potentialAction: {
        '@type': 'SearchAction',
        target: { '@type': 'EntryPoint', urlTemplate: SITE + '/#jobs?q={search_term_string}' },
        'query-input': 'required name=search_term_string',
      },
    },
  },
  {
    file: 'companies.html',
    title: '远程公司深度调研 · Junes远程',
    desc: '每周更新的远程公司深度调研：远程政策、在招岗位、薪资口径、招聘入口与员工口碑，帮远程求职者发现真实机会。',
    path: '/companies.html',
  },
  {
    file: 'aggregate.html',
    title: '远程工作网站聚合 · Junes远程',
    desc: '精选国内外远程工作招聘网站与社群聚合，方便远程求职者一站查找真实远程岗位机会。',
    path: '/aggregate.html',
  },
  { file: 'community.html', title: '加入远程工作者社群 · Junes远程', desc: '加入 Junes远程 互助社群，获取远程岗位内推、求职经验交流与市场信息。', path: '/community.html' },
  { file: 'member.html', title: '会员权益 · Junes远程', desc: '开通 Junes远程会员，解锁内推岗招聘方联系方式与真实投递入口，并加入远程工作者互助社群。', path: '/member.html' },
  { file: 'submit.html', title: '提交远程岗位 · Junes远程', desc: '在 Junes远程 免费提交远程招聘岗位，触达中文远程求职者社群。', path: '/submit.html' },
];

function buildBlock(p) {
  const graph = [ORG];
  if (p.extra) graph.push(p.extra);
  graph.push({
    '@type': 'WebPage', '@id': SITE + p.path + '#webpage',
    name: p.title, description: p.desc, url: SITE + p.path,
    isPartOf: { '@id': SITE + '/#website' },
    about: { '@id': SITE + '/#organization' },
    inLanguage: 'zh-CN',
  });
  const ld = { '@context': 'https://schema.org', '@graph': graph };
  const ldSafe = JSON.stringify(ld).replace(/</g, '\\u003c');
  return `${START}
<meta name="description" content="${p.desc}">
<meta name="keywords" content="远程工作,远程岗位,远程招聘,在家办公,远程公司,Junes远程">
<meta property="og:title" content="${p.title}">
<meta property="og:description" content="${p.desc}">
<meta property="og:type" content="website">
<meta property="og:url" content="${SITE + p.path}">
<meta property="og:site_name" content="Junes远程">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${SITE + p.path}">
<script type="application/ld+json">${ldSafe}</script>
${END}`;
}

let changed = 0;
for (const p of PAGES) {
  const fp = path.join(ROOT, p.file);
  if (!fs.existsSync(fp)) { console.log(`  ⏭ ${p.file} 不存在，跳过`); continue; }
  let html = fs.readFileSync(fp, 'utf8');
  const block = buildBlock(p);
  // 替换已有块（幂等）
  const re = new RegExp(START + '[\\s\\S]*?' + END);
  if (re.test(html)) {
    html = html.replace(re, block);
  } else if (/<\/head>/i.test(html)) {
    html = html.replace(/<\/head>/i, '  ' + block + '\n</head>');
  } else {
    console.log(`  ⚠ ${p.file} 无 </head>，跳过`);
    continue;
  }
  // 原子写入：先写临时文件再 rename，避免机器休眠/进程被杀时 writeFileSync 先截断后写入
  // 导致目标文件被留成 0 字节（2026-12-08 首页白屏事故根因）
  const tmp = fp + '.tmp';
  fs.writeFileSync(tmp, html);
  fs.renameSync(tmp, fp);
  changed++;
  console.log(`  ✅ ${p.file}`);
}
console.log(`\n完成：${changed} 个页面已注入 SEO meta（幂等）`);
