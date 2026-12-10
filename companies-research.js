// ============================================================
// 深度调研公司（Junes 每周约 3 篇远程公司分析）
// ------------------------------------------------------------
// 这是手动维护的数据源，scrape.sh 不会覆盖它。
// 展示在 companies.html「深度调研」板块，逐步替代静态 122 家列表。
//
// 字段说明：
//   id            research-<slug>，同时是 job_access 表的 job_id
//   name / logo   公司名与 emoji
//   oneLiner      一句话定位（免费展示）
//   date          调研日期 YYYY-MM-DD（新的在前）
//   summary       调研摘要 2-3 句（免费展示）
//   tags          标签数组（免费展示）
//   articleUrl    公众号完整调研文章链接（免费展示，可为空）
//   ---- 以下为会员专属，入库 job_access 后必须剥离明文 ----
//   applyUrl      招聘/投递入口链接（会员专享 → job_access.apply_url）
//   recruitMethod 招聘方式说明（会员专享 → job_access.contact）
//   contact_type  类型标记（一般填 other）
//
// 【入库流程（同精选岗）】
//   1. 条目里 applyUrl / recruitMethod 填明文
//   2. node scripts/export-job-access.mjs        # 生成 CSV（含 research-* 行）
//   3. service_role REST upsert job_access（或导入 CSV）
//   4. node scripts/strip-gated-fields.mjs --apply   # 剥离前端明文
//   5. 跑完必须 grep 具体链接/内容确认 0 残留
// ============================================================

const COMPANIES_RESEARCH = [
  {
    'id': 'research-syneoshealth',
    'name': 'Syneos Health',
    'logo': '🧪',
    'oneLiner': '全球 CRO 巨头 · 中国岗标 CHN-Remote，本地实体直签',
    'date': '2026-12-10',
    'summary': '2017 年由 INC Research 与 inVentiv Health 合并而成的全球临床研究外包（CRO）巨头，26,000+ 员工、覆盖 110+ 国家、2022 年营收 53.9 亿美元，2023 年被 Elliott 等财团以 71 亿美元私有化。2006 年进入中国，上海总部、1,000+ 员工覆盖 50+ 城市，2026 年完成收购百试达。对中国求职者最实在的一点：官方岗位直接标注 CHN-Remote（远程）与 CHN-Client（驻客户），CRA 等岗本地实体直签（非 EOR），有五险一金+补充公积金+多项津贴。调研拆解了岗位画像、薪资口径、Glassdoor 口碑（3.7 分、薪酬 3.4 最低）与双系统投递入口。',
    'tags': ['CRO临床研究', '医药外企', 'CHN-Remote', '本地实体直签'],
    'articleUrl': 'https://mp.weixin.qq.com/s/yUDBmquM86MRDaiuCBK7rg',
    'applyUrl': '',
    'recruitMethod': '',
    'contact_type': '',
  },
  {
    'id': 'research-ailytics',
    'name': 'Ailytics',
    'logo': '🏗️',
    'oneLiner': '新加坡视觉 AI · 一半岗位远程，中国时区在圈内',
    'date': '2026-12-08',
    'summary': '新加坡视觉 AI 公司，用既有 IP 摄像头做高危工地安全监控——单目摄像头重建 3D 空间、无需新硬件，2 周上线，现场检出精度 85-99%，已覆盖 15 国 400+ 部署、监控 5 亿+平米，客户含樟宜机场 T5、DHL、罗马达芬奇机场。2026 年 10 月 A 轮超额认购 740 万美元。最对中国读者友好的一点：21 个在招岗约一半标 APAC Remote，核心协作窗口是新加坡时区 ±2.5 小时——中国大陆刚好在招聘圈内。调研拆解了技术路线、远程岗位画像、薪酬口碑短板与投递入口。',
    'tags': ['视觉AI', '新加坡', 'APAC远程', '对中国时区友好'],
    'articleUrl': 'https://mp.weixin.qq.com/s/1sMEmfA5mV-o7y4QRHEUEw',
    'applyUrl': '',
    'recruitMethod': '',
    'contact_type': '',
  },
  {
    'id': 'research-telnyx',
    'name': 'Telnyx',
    'logo': '📡',
    'oneLiner': '持牌电信运营商 · 两个中国岗直招 AI 基建先遣队',
    'date': '2026-12-04',
    'summary': '经营 16 年的美国持牌电信运营商，自己持牌照、租机房、铺光纤、买 GPU，靠盈利活下来（16 年只融了两百多万美元）。内部部署 1,400 个 AI Agent 由 150 人工程团队监督，官网连 llms.txt、MCP 服务器、按调用计费的 x402 通道都给 Agent 备好了——它认真假设未来客户是 AI。当前两个中国岗直接挂在 Greenhouse：Founding Program Lead（搭中国招聘通道）和 Inference Infrastructure Architect（vLLM/SGLang 推理栈），JD 明说最适合的人很多在中国。调研拆解了岗位画像、薪酬口碑短板（薪酬福利 2.9/5）与时区协作的真实代价。',
    'tags': ['电信基建', 'AI推理', '中国远程岗', 'Greenhouse直投'],
    'articleUrl': 'https://mp.weixin.qq.com/s/YlGo634zbEqqK3U1BTlRTA',
    'applyUrl': '',
    'recruitMethod': '',
    'contact_type': '',
  },
  {
    'id': 'research-levanta',
    'name': 'Levanta',
    'logo': '🛒',
    'oneLiner': '亚马逊联盟营销 SaaS · 亚洲区 CSM 远程岗',
    'date': '2026-12-03',
    'summary': '西雅图远程优先 SaaS 公司，帮亚马逊卖家一键管理创作者带货（自动生成推广链接、设佣金、追踪转化），覆盖 Amazon/Shopify/Walmart，客户包括 HexClad、MANSCAPED 等，A 轮融资 2,000 万美元。创始团队此前公司 Grovia 已被收购，Glassdoor 评价全正面，「Life Comes First」写进价值观。当前 10 个在招岗里有明确标注 Asia (Remote) 的中文流利 CSM 岗——会中文的亚洲远程人才是它的刚需。调研拆解了公司底细、远程政策与投递通道。',
    'tags': ['SaaS', 'Remote-First', '联盟营销', '亚洲远程岗'],
    'articleUrl': 'https://mp.weixin.qq.com/s/CM77VA8MiIHfP0aEMUgubg',
    'applyUrl': '',
    'recruitMethod': '',
    'contact_type': '',
  },
  {
    'id': 'research-fuseenergy',
    'name': 'Fuse Energy',
    'logo': '⚡',
    'oneLiner': '英国能源独角兽 · 中国供应链远程岗',
    'date': '2026-12-01',
    'summary': 'Revolut 前高管创办的伦敦能源公司，3 年做到集团盈利、ARR 超 5.5 亿美元、估值 50 亿美元。70 个在招岗里 40+ 个远程，其中多个标「Remote, China」——集中在供应链方向（质量工程师/供应链经理/招聘官），因为它的硬件供应链根在中国。调研拆解了岗位画像、远程边界与口碑红旗（WLB 2.4）。',
    'tags': ['能源科技', '英国独角兽', '中国供应链岗'],
    'articleUrl': 'https://mp.weixin.qq.com/s/oV4r820ucjuVnPBj0YBwvQ',
    'applyUrl': '',
    'recruitMethod': '',
    'contact_type': '',
  },
  {
    'id': 'research-grokglobal',
    'name': 'Grok Global',
    'logo': '🎓',
    'oneLiner': '大学海外招生代雇 · 9 个中国远程岗',
    'date': '2026-12-01',
    'summary': '和马斯克的 Grok AI 无关——这家 2005 年成立的纽约公司替全球大学在中国、印度等生源市场「代雇」本地招生官，服务 160+ 教育机构、团队一年增长 37%。当前 17 个在招岗里 9 个远程，多个标注「Remote, China」——对留学中介、语培机构从业者，是一条从「乙方」跳到「大学官方编制外岗位」的通道。调研拆解了岗位画像、差旅真相与投递入口。',
    'tags': ['国际教育', 'Remote China', '企业直聘'],
    'articleUrl': 'https://mp.weixin.qq.com/s/4MUWYrqqrr4tB387pGM03g',
    'applyUrl': '',
    'recruitMethod': '',
    'contact_type': '',
  },
  {
    'id': 'research-modesens',
    'name': 'ModeSens',
    'logo': '🛍️',
    'oneLiner': '奢侈品比价平台 · 中国区全员居家办公',
    'date': '2026-12-01',
    'summary': '微软工程师为买手太太写的比价工具，10 年零融资做到覆盖 950+ 家电商、8.2 万个品牌。对中文读者最友好的一点：中国区岗位全部居家办公、不限城市（大同都能投），Python 工程师开到 20-30K，美区产品岗甚至要求会中文。调研拆解了在招岗位、薪资口径与真实投递通道。',
    'tags': ['电商比价', '零融资', '中国远程'],
    'articleUrl': 'https://mp.weixin.qq.com/s/wvFIY-JgkRmte9E2JdqAAg',
    'applyUrl': '',
    'recruitMethod': '',
    'contact_type': '',
  },
  {
    'id': 'research-genscript',
    'name': '金斯瑞 GenScript',
    'logo': '🧬',
    'oneLiner': '全球最大基因合成商 · 欧美销售岗可远程',
    'date': '2026-12-01',
    'summary': '全球每 2.8 个合成基因就有 1 个出自这家南京总部公司，港交所上市、6000+ 员工。它不是全远程公司，但欧美商业化条线约两成岗位可 100% 远程——80 个在招岗里藏着一条给有海外背景生命科学人才的真实通道。调研拆解了具体远程岗、薪资口径与招聘流程。',
    'tags': ['生命科学', '上市巨头', '欧美远程岗'],
    'articleUrl': '',
    'applyUrl': '',
    'recruitMethod': '',
    'contact_type': '',
  }
];
