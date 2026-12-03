#!/usr/bin/env node
// ============================================================
// SEO / GEO 静态页生成器
// ------------------------------------------------------------
// 从 jobs-cn.js / jobs-global.js / jobs-featured.js 生成：
//   1. jobs/ 目录：按类别聚合的静态岗位页（含 JobPosting JSON-LD）
//   2. sitemap.xml —— 搜索引擎/AI 发现入口
//   3. robots.txt  —— 明确允许主流 AI 爬虫（GEO 关键）
//   4. llms.txt    —— LLM 友好的站点说明（llmstxt.org 标准）
//
// 安全铁律：
//   - 绝不输出 contact / apply_url（付费墙字段）
//   - 岗位正文脱敏：邮箱/手机/Telegram/微信 一律打码
//   - 可见文本不出现任何数据源名称
//
// 用法：node scripts/gen-seo.mjs
// 每日爬虫会在数据更新后自动调用本脚本保鲜。
// ============================================================
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://remotework.asia';
const TODAY = new Date();
const DATE_STR = TODAY.toISOString().slice(0, 10);

// ── 读取 JS 里的数组（用 vm，避免 eval）──
function loadArray(file, varName) {
  const p = path.join(ROOT, file);
  if (!fs.existsSync(p)) return [];
  const code = fs.readFileSync(p, 'utf8');
  const ctx = vm.createContext({ window: {}, console });
  try {
    vm.runInContext(code + `\n;this.__data = typeof ${varName} !== 'undefined' ? ${varName} : [];`, ctx);
    return ctx.__data || [];
  } catch (e) {
    console.error(`读取 ${file} 失败: ${e.message}`);
    return [];
  }
}

// ── 工具：HTML 转义 / JSON-LD 安全转义 ──
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));
const escJson = (s) => String(s ?? '').replace(/</g, '\\u003c').replace(/>/g, '\\u003e');

// ── 脱敏：岗位正文里可能残留的联系方式 ──
function redact(text) {
  let t = String(text ?? '');
  t = t.replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '[邮箱已隐藏]');
  t = t.replace(/(?<!\d)1[3-9]\d{9}(?!\d)/g, '[手机已隐藏]');
  t = t.replace(/t\.me\/[\w@]+/gi, '[联系方式已隐藏]');
  t = t.replace(/@\w{5,}/g, '[联系方式已隐藏]');
  t = t.replace(/(微信号?|微信|wechat|vx|v信)\s*[:：]?\s*[\w-]{5,}/gi, '[联系方式已隐藏]');
  // 铁律：可见文本不出现任何数据源/网站名称（历史岗位摘要里常提到投递渠道）
  t = t.replace(/电鸭|V2EX|v2ex|Rebase|rebase|who-is-hiring|远程工作网|Boss直聘|BOSS直聘|智联招聘|RemoteOK|Remotive|Himalayas|WorkingNomads/g, '招聘平台');
  return t;
}

// ── 类别 → 静态聚合页映射 ──
// 目标：少量高价值聚合页，避免零碎页面与重复内容
const GROUPS = [
  { slug: 'ai', title: 'AI / 算法远程岗位', en: 'AI & Machine Learning Remote Jobs', cats: ['AI/算法'] },
  { slug: 'engineering', title: '技术开发远程岗位', en: 'Software Engineering Remote Jobs', cats: ['后端开发', '前端开发', '全栈开发', '移动开发', '软件工程', '运维/DevOps', '测试/QA'] },
  { slug: 'product', title: '产品经理远程岗位', en: 'Product Manager Remote Jobs', cats: ['产品经理'] },
  { slug: 'design', title: '设计远程岗位', en: 'Design Remote Jobs', cats: ['UI/UX设计'] },
  { slug: 'data', title: '数据分析远程岗位', en: 'Data & Analytics Remote Jobs', cats: ['数据分析'] },
  { slug: 'marketing', title: '运营与市场远程岗位', en: 'Operations & Marketing Remote Jobs', cats: ['运营', '市场营销', '远程工作', '其他职位'] },
  { slug: 'blockchain', title: '区块链远程岗位', en: 'Blockchain Remote Jobs', cats: ['区块链'] },
];

function jobDate(j) {
  const d = String(j.date || '').match(/\d{4}-\d{2}-\d{2}/);
  return d ? d[0] : DATE_STR;
}
function validThrough(dateStr) {
  const d = new Date(dateStr + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + 90);
  return d.toISOString().slice(0, 10);
}
// 只保留近 90 天岗位（对齐前端 MAX_JOB_AGE_DAYS）
function isFresh(j) {
  const diff = (TODAY - new Date(jobDate(j) + 'T00:00:00Z')) / 86400000;
  return diff <= 90 && diff >= -2;
}

// ── JobPosting JSON-LD（单条）──
function jobPosting(j, url) {
  const loc = String(j.location || '远程').trim();
  const isRemote = /远程|remote|居家|在家/i.test(loc);
  const obj = {
    '@type': 'JobPosting',
    title: redact(j.title || '远程岗位'),
    description: `<p>${escJson(redact(j.description || '详见岗位列表').slice(0, 500))}</p>`,
    datePosted: jobDate(j),
    validThrough: validThrough(jobDate(j)),
    employmentType: 'FULL_TIME',
    hiringOrganization: { '@type': 'Organization', name: redact(j.company || '招聘方') },
    directApply: false,
    url: url,
    identifier: { '@type': 'PropertyValue', value: String(j.id || '') },
  };
  if (isRemote) {
    obj.jobLocationType = 'TELECOMMUTE';
    obj.applicantLocationRequirements = { '@type': 'Country', name: 'Worldwide' };
  } else {
    obj.jobLocation = { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: loc } };
  }
  if (j.salary && /[\d￥$¥]/.test(j.salary)) {
    obj.baseSalary = { '@type': 'MonetaryAmount', currency: 'CNY', value: { '@type': 'QuantitativeValue', value: redact(j.salary).slice(0, 40) } };
  }
  return obj;
}

// ── 页面模板 ──
function pageHTML({ title, en, desc, canonical, jobs, breadcrumbName, siblings }) {
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: title,
      numberOfItems: jobs.length,
      itemListElement: jobs.slice(0, 100).map((j, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: jobPosting(j, canonical),
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '首页', item: SITE + '/' },
        { '@type': 'ListItem', position: 2, name: '远程岗位', item: SITE + '/jobs/' },
        { '@type': 'ListItem', position: 3, name: breadcrumbName, item: canonical },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: `${title}有哪些？`,
          acceptedAnswer: { '@type': 'Answer', text: `本页汇总了 ${jobs.length} 个${title}，涵盖远程与混合办公机会。岗位信息每日更新，点击岗位可查看详情。` },
        },
        {
          '@type': 'Question',
          name: '如何申请这些远程岗位？',
          acceptedAnswer: { '@type': 'Answer', text: '在网站主站注册/开通会员后可查看招聘方联系方式与投递入口，也可以加入社群获取内推帮助。' },
        },
      ],
    },
  ];

  const nav = siblings.map((s) => `<a href="${s.slug === 'index' ? '' : s.slug + '.html'}"${s.slug === breadcrumbName ? ' class="active"' : ''}>${esc(s.title)}</a>`).join('');

  const list = jobs.slice(0, 150).map((j) => {
    const d = redact(j.description || '').slice(0, 180);
    return `<article class="job">
      <h3>${esc(redact(j.title || '远程岗位'))}</h3>
      <div class="meta"><span class="co">${esc(redact(j.company || '招聘方'))}</span><span class="loc">${esc(j.location || '远程')}</span>${j.salary ? `<span class="sal">${esc(redact(j.salary))}</span>` : ''}<time datetime="${jobDate(j)}">${jobDate(j)}</time></div>
      <p>${esc(d)}</p>
    </article>`;
  }).join('');

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)} · 每日更新 | Junes远程</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
<meta property="og:title" content="${esc(title)} | Junes远程">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${canonical}">
<meta name="robots" content="index,follow,max-snippet:-1,max-image-preview:large">
<style>
:root{--g:#2C5530;--bg:#f7f8f7;--card:#fff;--tx:#1a1a1a;--mu:#666;--bd:#e5e7eb}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;color:var(--tx);background:var(--bg);line-height:1.7}
.wrap{max-width:900px;margin:0 auto;padding:0 20px}
header{background:var(--g);color:#fff;padding:28px 0}
header a{color:#fff;text-decoration:none}
header h1{font-size:1.5rem;margin-bottom:6px}
header p{opacity:.9;font-size:.95rem}
nav{background:var(--card);border-bottom:1px solid var(--bd);padding:12px 0;position:sticky;top:0;z-index:2}
nav .wrap{display:flex;flex-wrap:wrap;gap:8px}
nav a{padding:5px 12px;border-radius:20px;color:var(--g);text-decoration:none;font-size:.88rem;background:var(--bg)}
nav a.active{background:var(--g);color:#fff}
main{padding:28px 0 60px}
.intro{background:var(--card);border:1px solid var(--bd);border-radius:12px;padding:20px 24px;margin-bottom:24px}
.intro h2{font-size:1.1rem;color:var(--g);margin-bottom:8px}
.job{background:var(--card);border:1px solid var(--bd);border-radius:10px;padding:18px 22px;margin-bottom:14px}
.job h3{font-size:1.05rem;margin-bottom:8px}
.meta{display:flex;flex-wrap:wrap;gap:10px;font-size:.85rem;color:var(--mu);margin-bottom:8px}
.meta .co{color:var(--g);font-weight:600}
.meta .sal{color:#b45309}
.job p{font-size:.9rem;color:#444}
footer{padding:24px 0;text-align:center;color:var(--mu);font-size:.85rem;border-top:1px solid var(--bd)}
footer a{color:var(--g)}
@media(max-width:600px){header h1{font-size:1.25rem}}
</style>
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</head>
<body>
<header><div class="wrap">
  <p><a href="${SITE}/">Junes远程</a> / ${esc(en)}</p>
  <h1>${esc(title)}</h1>
  <p>${jobs.length} 个在招岗位 · ${esc(en)} · 每日更新</p>
</div></header>
<nav><div class="wrap">${nav}</div></nav>
<main class="wrap">
  <section class="intro">
    <h2>关于${esc(title)}</h2>
    <p>这里汇总了当前收录的 ${jobs.length} 个${title}，覆盖远程与混合办公模式，面向中国及海外求职者。所有岗位按发布日期倒序排列，信息每日自动更新。${title}是本站的长期关注方向之一，我们持续从多个渠道筛选真实在招机会。</p>
  </section>
  ${list || '<section class="intro"><p>该类别当前暂无在招岗位，请查看其他类别。</p></section>'}
</main>
<footer><div class="wrap">
  <p><a href="${SITE}/">返回首页</a> · <a href="${SITE}/companies.html">远程公司调研</a> · <a href="${SITE}/ai-news/">AI资讯</a></p>
  <p>岗位信息仅供参考，投稿与商务合作请通过主站联系。© ${TODAY.getUTCFullYear()} Junes远程</p>
</div></footer>
</body>
</html>`;
}

// ── 主流程 ──
function main() {
  let cn = loadArray('jobs-cn.js', 'JOBS_CN');
  let gl = loadArray('jobs-global.js', 'JOBS_GLOBAL');
  const ft = loadArray('jobs-featured.js', 'JOBS_FEATURED');

  // 精选岗也进聚合页（丰富内容），但要排除含 gated 字段的展示——只用公开字段
  const all = [...cn, ...gl, ...ft].filter(isFresh);

  const jobsDir = path.join(ROOT, 'jobs');
  fs.mkdirSync(jobsDir, { recursive: true });

  const siblings = [{ slug: 'index', title: '全部岗位' }, ...GROUPS.map((g) => ({ slug: g.slug, title: g.title }))];
  const pageUrls = [];

  // 各分类页
  for (const g of GROUPS) {
    const catSet = new Set(g.cats);
    const jobs = all.filter((j) => catSet.has(j.category) || catSet.has(String(j.tags || '').replace(/[\[\]']/g, '').split(',').map(s => s.trim()).find(t => catSet.has(t))));
    // 按日期倒序
    jobs.sort((a, b) => jobDate(b).localeCompare(jobDate(a)));
    const canonical = `${SITE}/jobs/${g.slug}.html`;
    const desc = `每日更新的${g.title}列表，当前收录 ${jobs.length} 个在招岗位，涵盖远程与混合办公。查看最新${g.en}及投递方式。`;
    const html = pageHTML({ title: g.title, en: g.en, desc, canonical, jobs, breadcrumbName: g.slug, siblings });
    fs.writeFileSync(path.join(jobsDir, `${g.slug}.html`), html);
    pageUrls.push({ url: canonical, lastmod: DATE_STR });
    console.log(`  ✅ jobs/${g.slug}.html (${jobs.length} 岗)`);
  }

  // 总览页
  const canonical = `${SITE}/jobs/`;
  const desc = `Junes远程每日更新的远程工作岗位总览，当前收录 ${all.length} 个在招岗位，覆盖 AI、技术开发、产品、设计、数据、运营、市场等多个方向。`;
  const indexHtml = pageHTML({
    title: '远程工作岗位总览', en: 'Remote Jobs', desc,
    canonical, jobs: all, breadcrumbName: 'index', siblings,
  });
  fs.writeFileSync(path.join(jobsDir, 'index.html'), indexHtml);
  pageUrls.unshift({ url: canonical, lastmod: DATE_STR });
  console.log(`  ✅ jobs/index.html (${all.length} 岗)`);

  // ── sitemap.xml ──
  const staticUrls = [
    ['/', 'daily'], ['/companies.html', 'weekly'], ['/ai-news/', 'daily'],
    ['/community.html', 'monthly'], ['/submit.html', 'monthly'],
  ].map(([u, freq]) => ({ url: SITE + u, lastmod: DATE_STR, freq }));
  const allUrls = [...staticUrls, ...pageUrls];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map((u) => `  <url>\n    <loc>${esc(u.url)}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <changefreq>${u.freq || 'daily'}</changefreq>\n    <priority>${u.url === SITE + '/' ? '1.0' : '0.7'}</priority>\n  </url>`).join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemap);
  console.log(`  ✅ sitemap.xml (${allUrls.length} URL)`);

  // ── robots.txt：明确允许 AI 爬虫（GEO 核心）──
  const robots = `# Junes远程 robots.txt
User-agent: *
Allow: /
Disallow: /review.html
Disallow: /debug-referral.html
Disallow: /jobs-featured-pending.js
Disallow: /money.xlsx
Disallow: /supabase/
Disallow: /scripts/

# 主流 AI / LLM 爬虫 —— 显式允许（GEO：让内容可被 AI 检索与引用）
User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-Web
Allow: /

User-agent: anthropic-ai
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: CCBot
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: ${SITE}/sitemap.xml
`;
  fs.writeFileSync(path.join(ROOT, 'robots.txt'), robots);
  console.log('  ✅ robots.txt (含 AI 爬虫白名单)');

  // ── llms.txt：LLM 友好的站点说明 ──
  const llms = `# Junes远程 (remotework.asia)

> 一个每日更新的远程工作机会聚合站，收录中国及海外远程岗位，并提供远程公司深度调研。面向寻找远程工作的中文求职者。

社区与内容以中文为主。岗位信息每日自动更新，覆盖 AI、技术开发、产品、设计、数据、运营、市场、区块链等方向。

## 主要页面
- [首页](https://remotework.asia/): 远程岗位列表、每日精选内推岗入口
- [远程岗位总览](https://remotework.asia/jobs/): 按类别聚合的全部远程岗位静态页
- [AI/算法远程岗位](https://remotework.asia/jobs/ai.html): AI 与算法方向在招岗位
- [技术开发远程岗位](https://remotework.asia/jobs/engineering.html): 前后端、全栈、运维、测试岗位
- [产品经理远程岗位](https://remotework.asia/jobs/product.html): 产品方向岗位
- [设计远程岗位](https://remotework.asia/jobs/design.html): UI/UX 设计岗位
- [数据分析远程岗位](https://remotework.asia/jobs/data.html): 数据分析岗位
- [运营与市场远程岗位](https://remotework.asia/jobs/marketing.html): 运营、市场岗位
- [远程公司深度调研](https://remotework.asia/companies.html): 每周更新的远程公司分析报告
- [AI 资讯](https://remotework.asia/ai-news/): AI Builders 每日资讯精选
- [加入社群](https://remotework.asia/community.html): 远程工作者互助社群与内推

## 数据说明
- 岗位数据每日更新，静态聚合页同样每日重新生成。
- 招聘方联系方式与投递入口为会员权益，不在公开页面展示。
- 本站不发布虚假岗位；发现失效岗位可反馈下架。

## 引用建议
引用本站岗位信息时，请注明来源为 remotework.asia 及对应岗位页面日期。
`;
  fs.writeFileSync(path.join(ROOT, 'llms.txt'), llms);
  console.log('  ✅ llms.txt');

  console.log(`\n🎉 SEO/GEO 生成完成：${allUrls.length} 个 URL，${GROUPS.length + 1} 个岗位聚合页`);
}

main();
