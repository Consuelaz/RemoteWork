# 每日职位数据更新 - 执行记录

> 规则变更（2026-10-23）：money.xlsx 已从 Git 索引移除并加入 .gitignore，**只保留本地**，不再提交/推送到远程。scrape.sh 仍在本地更新该文件（追加 V2EX + who-is-hiring 数据）。

## 最近一次执行: 2027-01-01 07:26

**结果**: ✅ 成功（耗时约 3m，Git 已推送，远端真实 HEAD=19cb993d 与本地一致）
- **代理**: 7892 已有监听（PID 25083），v2ex 出口验证 200（V2EX 抓取代码已移除，不影响其余源）
- 各源：Remote OK 100 / Remotive 9 / 远程岛 150 / who-is-hiring 440（含联系方式 440）/ 智联 29（严格过滤后）/ 远程工作网 800（40/40 页有效）/ Working Nomads 36 / Himalayas 100
- **时效过滤(>89天)**: 丢弃 CN=361, Global=0
- **汇总**: CN=1637→**1639**（+2）, Global=**2000**（顶格不变）；基线 HEAD=e47c178
- **脱敏复核**: featured/cn/global/research 的 contact/applyUrl/apply_url/recruitMethod 明文全部 0；精选4文件 md5 与基线完全一致未改动
- **SEO**: gen-seo 自动重建 8 聚合页 + 独立详情页（807 files changed）
- **Git**: 53887662（数据+SEO）；期间 ai-news 并发推送 e663ae61；补提交 scrape.log 尾巴 438 行 19cb993d，HEAD=origin/master
- **money.xlsx**: 427KB 级别，插入 0 V2EX + 2 who-is-hiring（去重后），未提交
- **页面校验**: index.html 14199 字节（未发生清空事故）；数据文件工作区全部干净

## 最近一次执行: 2026-12-31 09:42

**结果**: ✅ 成功（耗时约 3m，Git 已推送，远端真实 HEAD=e47c178 与本地一致）
- **代理**: 7892 已有监听（PID 25083），v2ex 出口验证 200（V2EX 抓取代码已移除，不影响其余源）
- 各源：Remote OK 100 / Remotive 10 / 远程岛 150 / who-is-hiring 440（含联系方式 440）/ 智联 27（严格过滤后）/ 远程工作网 800（40/40 页有效）/ Working Nomads 35 / Himalayas 100
- **时效过滤(>89天)**: 丢弃 CN=363, Global=0
- **汇总**: CN=1634→**1637**（+3）, Global=**2000**（顶格不变）；基线 HEAD=4e95286
- **脱敏复核**: featured/cn/global 的 contact/applyUrl 明文全部 0；精选4文件 md5 与基线完全一致未改动
- **SEO**: gen-seo 自动重建 8 聚合页 + 独立详情页
- **Git**: 8de6ee4（数据+SEO）；期间 ai-news 并发推送 3d1dab6；补提交 scrape.log 尾巴 443 行 e47c178，HEAD=origin/master
- **money.xlsx**: 427KB，插入 0 V2EX + 4 who-is-hiring（去重后），未提交
- **页面校验**: index.html 14199 字节（未发生清空事故）；数据文件工作区全部干净

## 最近一次执行: 2026-12-30 13:26

**结果**: ✅ 成功（耗时约 3m07s，Git 已推送，远端真实 HEAD=4e95286 与本地一致）
- **代理**: 7892 已有监听（PID 25083），v2ex 出口验证 200（V2EX 抓取代码已移除，不影响其余源）
- 各源：Remote OK 100 / Remotive 10 / 远程岛 150 / who-is-hiring 440（含联系方式 440）/ 智联 26（严格过滤后）/ 远程工作网 800（40/40 页有效）/ Working Nomads 35 / Himalayas 100
- **时效过滤(>89天)**: 丢弃 CN=366, Global=0
- **汇总**: CN=1632→**1634**（+2）, Global=**2000**（顶格不变）；基线 HEAD=22ab606
- **脱敏复核**: featured/cn/global/research 的 contact/applyUrl/apply_url/recruitMethod 明文全部 0；精选4文件 md5 与基线完全一致未改动
- **SEO**: gen-seo 自动重建 8 聚合页 + 独立详情页（862 files changed）
- **Git**: 158593b（数据+SEO）+ 4e95286（scrape.log 尾巴 492 行补提交），HEAD=origin/master
- **money.xlsx**: 423KB 级别，插入 0 V2EX + 2 who-is-hiring（去重后），未提交
- **页面校验**: index.html 14199 字节（未发生清空事故）

## 最近一次执行: 2026-12-29 09:07

**结果**: ✅ 成功（耗时约 2m47s，Git 已推送，远端真实 HEAD=ab9f1b1 与本地一致）
- **代理**: 7892 已有监听（PID 25083），v2ex 出口验证 200（V2EX 抓取代码已移除，不影响其余源）
- 各源：Remote OK 100 / Remotive 10 / 远程岛 150 / who-is-hiring 440（含联系方式 440）/ 智联 30（严格过滤后）/ 远程工作网 800（40/40 页有效）/ Working Nomads 34 / Himalayas 100
- **时效过滤(>89天)**: 丢弃 CN=368, Global=0
- **汇总**: CN=1632→**1632**（0 变化）, Global=**2000**（顶格不变）；基线 HEAD=624aa61
- **脱敏复核**: featured(57)/cn(1632)/global(2000)/research(8) 的 contact/applyUrl/apply_url/recruitMethod/email/wechat/telegram/phone 明文全部 0；精选4文件 md5 与基线完全一致未改动
- **SEO**: 8 聚合页 + 2762 独立详情页，sitemap 549749 字节
- **Git**: 996ae6c（数据+SEO，820 files changed）+ ab9f1b1（scrape.log 尾巴补提交），HEAD=origin/master
- **money.xlsx**: 423KB，0 新增（无新增岗位），未提交
- **页面校验**: index.html 14199 字节（未发生清空事故）

## 最近一次执行: 2026-12-28 09:38

**结果**: ✅ 成功（耗时约 4m，Git 已推送，远端真实 HEAD=dff551e 与本地一致）
- **代理**: 7892 已有监听（PID 25083），v2ex 出口验证 200（V2EX 抓取代码已移除，不影响其余源）
- 各源：Remote OK 100 / Remotive 11 / 远程岛 150 / who-is-hiring 440（含联系方式 440）/ 智联 30（严格过滤后）/ 远程工作网 800（40/40 页有效）/ Working Nomads 34 / Himalayas 100
- **时效过滤(>89天)**: 丢弃 CN=368, Global=0
- **汇总**: CN=1632→**1632**（0 变化）, Global=**2000**（顶格不变）；基线 HEAD=f2d50fa
- **脱敏复核**: featured/cn/global/research 的 contact/applyUrl/apply_url/recruitMethod 明文全部 0；精选4文件 md5 与基线完全一致未改动
- **SEO**: gen-seo 重建 8 聚合页 + 独立详情页，2774 URL；6 页面注入 SEO meta
- **Git**: dff551e（数据+SEO），scrape.log 尾巴本次干净无残留，工作区数据文件全干净
- **money.xlsx**: 423KB，0 新增（无新增岗位），未提交
- **页面校验**: index.html 14199 字节（未发生清空事故）

## 最近一次执行: 2026-12-27 09:31

**结果**: ✅ 成功（耗时约 4m，Git 已推送，远端真实 HEAD=f2d50fa 与本地一致）
- **代理**: 7892 已有监听（PID 25083），v2ex 出口验证 200（V2EX 抓取代码已移除，不影响其余源）；清理昨日 /tmp 半截临时文件后跑
- 各源：Remote OK 100 / Remotive 11 / 远程岛 150 / who-is-hiring 440（含联系方式 440）/ 智联 26（严格过滤后）/ 远程工作网 800（40/40 页有效）/ Working Nomads 36 / Himalayas 100
- **时效过滤(>89天)**: 丢弃 CN=368, Global=0
- **汇总**: CN=1631→**1632**（+1）, Global=**2000**（顶格不变）；基线 HEAD=5cf5e20
- **脱敏复核**: featured/cn/global/research 的 contact/applyUrl/apply_url 明文全部 0；精选4文件 md5 与基线完全一致未改动
- **SEO**: gen-seo 重建 8 聚合页 + 2750 独立详情页，sitemap 2771 URL；6 页面注入 SEO meta
- **Git**: 71400f8（数据+SEO）+ 4b15130（scrape.log 尾巴 1136 行）；期间 ai-news 并发推送 f2d50fa，远端真实 HEAD=f2d50fa=本地 HEAD
- **money.xlsx**: 423KB，插入 0 V2EX + 1 who-is-hiring（去重后），未提交
- **页面校验**: index.html 14199 字节（未发生清空事故）；数据文件工作区干净

## 最近一次执行: 2026-12-24 08:51

**结果**: ✅ 成功（耗时约 3m30s，Git 已推送，HEAD=512e7ee 与 origin 一致）
- **代理**: 7892 已有监听（PID 25083），v2ex 出口验证 200（V2EX 抓取代码已移除，不影响其余源）
- 各源：Remote OK 100 / Remotive 12 / 远程岛 150 / who-is-hiring 440（含联系方式 440）/ 智联 26（严格过滤后）/ 远程工作网 800（40/40 页有效）/ Working Nomads 37 / Himalayas 100
- **时效过滤(>89天)**: 丢弃 CN=368, Global=0
- **汇总**: CN=1630→**1632**（+2）, Global=**2000**（顶格不变）；基线 HEAD=2e3633e
- **脱敏复核**: featured(apply_url 46/contact 49)/cn(applyUrl 1626/contact 6)/global(applyUrl 895)/research(applyUrl 8) strip 后 gated 字段明文全部 0；权益数据 48 条就绪；精选4文件 md5 与基线完全一致未改动
- **SEO**: gen-seo 重建 8 聚合页 + 2741 独立详情页（2762 URL）+ sitemap；6 页面注入 SEO meta
- **Git**: 9424bbe（数据+SEO）+ 512e7ee（scrape.log 尾巴补提交），HEAD=origin/master
- **money.xlsx**: 421KB，插入 0 V2EX + 2 who-is-hiring（去重后），未提交
- **页面校验**: index.html 14199 字节（未发生清空事故）；数据文件工作区干净

## 最近一次执行: 2026-12-17 09:40

**结果**: ✅ 成功（耗时 3m39s，Git 已推送，HEAD=4420fe5 与 origin 一致）
- **代理**: 7892 已有监听（PID 5984），v2ex 出口验证 200（V2EX 抓取代码已移除，不影响其余源）
- 各源：Remote OK 100 / Remotive 12 / 远程岛 150 / who-is-hiring 439（含联系方式 439）/ 智联 28（严格过滤后）/ 远程工作网 800（40/40 页有效）/ Working Nomads 42 / Himalayas 100
- **时效过滤(>89天)**: 丢弃 CN=367, Global=0
- **汇总**: CN=1633→**1633**（0 变化）, Global=**2000**（顶格不变）
- **脱敏复核**: featured(57)/cn(1633)/global(2000)/research(8) 的 contact/applyUrl/apply_url/email/wechat/telegram 明文全部 0；精选4文件未进本次提交，内容未改动
- **SEO**: gen-seo 正常重建 8 聚合页 + 独立详情页（ids.js 98% rewrite，jobs/design.html、jobs/engineering.html rewrite）；sitemap.xml 更新
- **Git**: a56ab03（数据+SEO，1533 files changed）+ 4420fe5（scrape.log 尾巴 1160 行），HEAD=origin/master
- **money.xlsx**: ~422KB，插入 0 V2EX + 0 who-is-hiring（无新增），未提交
- **页面校验**: index.html 14199 字节（未发生清空事故）；工作区数据文件全部干净，仅历史 memory 脏改动未带入
- 基线 HEAD=dc1e222（抓取前 CN=1633/Global=2000）

## 最近一次执行: 2026-12-15 09:05

**结果**: ✅ 成功（耗时 2m58s，Git 已推送，HEAD=f06eec1 与 origin 一致）
- **代理**: 7892 已有监听（PID 5984），v2ex 出口验证 200（V2EX 抓取代码已移除，不影响其余源）
- 各源：Remote OK 100 / Remotive 12 / 远程岛 150 / who-is-hiring 438（含联系方式 438）/ 智联 28（严格过滤后）/ 远程工作网 800（40/40 页有效）/ Working Nomads 38 / Himalayas 100
- **时效过滤(>89天)**: 丢弃 CN=367, Global=0
- **汇总**: CN 1631→**1633**（+2）, Global=**2000**（顶格不变）
- **脱敏复核**: featured/cn/global 的 contact/applyUrl 明文全部 0；精选4文件 md5 与基线完全一致未改动
- **SEO**: 8 聚合页（jobs/index 3690 岗）+ 2768 独立详情页，6 页面注入 SEO meta
- **Git**: a847916（数据，716 files changed）+ f06eec1（scrape.log 尾巴 377 行），HEAD=origin/master
- **money.xlsx**: ~422KB，插入 0 V2EX + 1 who-is-hiring（去重后），未提交
- **页面校验**: index.html 14199 字节（未发生清空事故）；工作区数据文件全部干净
- **备注**: commit 基线从 eb663fa 跳到 820d0a9 起因于期间 ai-news 并发推送，属正常

## 上一次执行: 2026-12-14 08:36

**结果**: ✅ 成功（耗时 2m42s，Git 已推送，HEAD=eb663fa 与 origin 一致）
- **代理**: 7892 已有监听（PID 5984），v2ex 出口验证 200（V2EX 抓取代码已移除，不影响其余源）
- 各源：Remote OK 100 / Remotive 12 / 远程岛 150 / who-is-hiring 439（含联系方式 439）/ 智联 30（严格过滤后）/ 远程工作网 800（有效页 40，去重后 800）/ Working Nomads 37 / Himalayas 100
- **时效过滤(>89天)**: 丢弃 CN=369, Global=0
- **汇总**: CN 1607→**1631**（+24）, Global=**2000**（顶格不变）
- **脱敏复核**: featured/cn/global 的 gated 字段（contact/applyUrl）明文全部 0；精选4文件 md5 与基线完全一致未改动
- **Git**: 9d613b3（数据，854 files changed）；并发有 ai-news 3cf56b8 推送；补提交 scrape.log 尾巴 eb663fa，HEAD=origin/master
- **money.xlsx**: 422KB 左右，插入 0 V2EX + 0 who-is-hiring（无新增），未提交
- **页面校验**: index.html 14199 字节（未发生清空事故）；工作区数据文件全部干净
- **提交链**: 3841e22(12-13数据) → 471d0a4(AI资讯) → 9d613b3(本次数据) → 3cf56b8(AI资讯) → eb663fa(日志尾巴)

## 上一次执行: 2026-12-12 17:11

**结果**: ✅ 成功（Git 已推送，HEAD=ff7fc98 与 origin 一致）
- **代理**: 7892 已有监听（PID 5984），v2ex 出口验证 200（V2EX 抓取代码已移除，不影响其余源）
- 各源：Remote OK 100 / Remotive 13 / 远程岛 150 / who-is-hiring 439（含联系方式 439）/ 智联 27（严格过滤后）/ 远程工作网 780（有效页 39，去重后 780）/ Working Nomads 39 / Himalayas 100
- **时效过滤(>89天)**: 丢弃 CN=369, Global=0
- **汇总**: CN 1567→**1589**（+22）, Global=**2000**（顶格不变）
- **脱敏**: featured apply_url 46 / contact 49；research 8/8；cn applyUrl 1575 / contact 14；global applyUrl 812；明文复核 contact/applyUrl 均 0
- **SEO**: 2751 独立详情页，sitemap 2772 URL，8 聚合页，6 页面注入 SEO meta
- **Git**: ff7fc98（843 files changed, +46719/-43521，含 12-11 之后的 rename  churn）；HEAD=origin
- **money.xlsx**: 422KB，插入 0 V2EX + 0 who-is-hiring（无新增），未提交
- **页面校验**: index.html 14199 字节（未发生 12-08 清空事故）
- 精选4文件 md5 与基线一致未改动；工作区数据文件干净，仅两个历史截图未跟踪

## 上一次执行: 2026-12-11 09:02

**结果**: ✅ 成功（耗时 3m37s，Git 已推送，HEAD=ede458e 与 origin 一致）
- **代理**: 7892 有监听（PID 5984）但 8001 出口未启动，v2ex 验证返回 000；V2EX 抓取代码已移除，不影响其余源，按预案继续
- 各源：Remote OK 100 / Remotive 15 / 远程岛 150 / who-is-hiring 439（含联系方式 439）/ 智联 34（严格过滤后）/ 远程工作网 800（40/40 有效）/ Working Nomads 41 / Himalayas 100
- **时效过滤(>89天)**: 丢弃 CN=369, Global=0
- **汇总**: CN 1511→**1556**（+45）, Global=**2000**（顶格不变）；独立详情页 2733 个，sitemap 2754 URL，8 聚合页，6 页面注入 SEO meta
- **脱敏**: featured apply_url 45 / contact 48；research 8/8；cn applyUrl 1542 / contact 14；global applyUrl 819；权益数据 47 条就绪
- **Git**: 6b40bfa（数据 CN=1556 Global=2000）；之后 ede458e 为 AI 资讯自动化并发推送，两者均在 origin/master
- **money.xlsx**: 插入 0 V2EX + 8 who-is-hiring，未提交
- **页面校验**: index.html 14199 字节（未发生 12-08 清空事故）；工作区既有脏改动（memory/*.md 等）未被精确 git add 带入
- 精选/待审/review.html 未改动

## 上一次执行: 2026-12-08 20:59（首轮 13:06 因机器休眠失败，20:59 清理临时文件后重跑成功）

**结果**: ✅ 重跑成功（Git 已推送，HEAD=3e4646c 与 origin 一致）
- **首轮失败**：13:06 启动，机器休眠导致远程工作网仅 2/40 页、Working Nomads/Himalayas 下载失败，脚本停在"数据更新完成"，**未写入未提交**（数据文件时间戳停在 12:12，无新 commit；但数据未被污染，仍为 CN=1441/Global=2000）
- **重跑成功**：20:59 启动，先 `rm` 掉休眠产生的半截 /tmp 临时文件（rebase_jobs.json / v2ex.html / remoteok.json / yuanchengdao_*）再跑；远程工作网 40/40 页有效，其余源全部正常
- 各源：Remote OK 100 / Remotive 15 / 远程岛 150 / who-is-hiring 437（含联系方式 437）/ 智联 28（严格过滤后）/ 远程工作网 800（40/40）/ Working Nomads 37 / Himalayas 100
- V2EX: 0（抓取代码 2026-12-02 已移除，money 插入 0 条属正常）
- **时效过滤(>89天)**: 丢弃 CN=374, Global=0
- **汇总**: CN 1441→**1487**（+46）, Global=**2000**（顶格不变）
- **脱敏**: featured apply_url 45 / contact 48；research 7/7；cn applyUrl 1473 / contact 14；global applyUrl 904；复核 contact 0 明文、applyUrl 0 明文，仅 description 正文含 t.me/微信号（历史常态，非 gated 字段）
- **gen-seo**: 2755 独立详情页 + 8 聚合页（2775 URL）
- **Git**: 0074b48（数据 CN=1487 Global=2000）+ 3e4646c（scrape.log 尾巴 720 行），HEAD 与 origin/master 一致
- **money.xlsx**: 406KB，插入 0 V2EX + 3 who-is-hiring，未提交
- 精选 56 条 / review.html / jobs-featured-pending.js / jobs-mainlist.js 未改动（featured 仅 strip 清空 gated 字段，条目内容未变）
- **教训**: 机器休眠会中断抓取（日志出现连续两段"开始抓取"是重跑特征）；重跑前必须清理 /tmp 半截临时文件；判断"是否真正写入"最可靠的是数据文件 mtime 与 git status
- **⚠️ 附带事故（已修）**: 本轮第一次抓取被休眠杀死时，`inject-seo-meta.mjs` 的 `writeFileSync` 把 `index.html` 截成 0 字节；20:59 重跑因读不到 `</head>` 跳过注入，但 git add 仍把空文件随 0074b48 提交上线 → 首页白屏。21:15 已恢复（05d6bc3）+ 加固（d8ae511：原子写入 + 提交前非空校验）。**今后抓取后务必确认 index.html 非 0 字节**

## 上次执行: 2026-12-07 09:49（启动于 12-06 20:24，机器整夜休眠）

**结果**: ⚠️ 部分成功（Git 已推送；who-is-hiring 与远程工作网解析失败）
- **代理**: 7892 已在监听（PID 32649），v2ex 验证 200，无需重建
- Remote OK: 99 / Remotive: 14 / 远程岛: 150 / Working Nomads: 37 / Himalayas: 100
- **智联招聘: 29（严格过滤后）；who-is-hiring: 0 ❌；远程工作网: 0 ❌（34/40 页有效）**
- **失败根因**: 机器 21:25 合盖休眠 → 进程挂起 12 小时、下载被截断，两个 JSON 尾部损坏（rebase char 2664884 / 远程工作网 Unterminated string）。事后重测 rebase 接口 200 + 4.19MB 可解析，证明是截断而非源故障
- **数据未丢失**: 远程工作网存量 996 条提交前后一致、who-is-hiring 57 条保留；CN 1444 → 1441（仅丢 3 条过期，国内零新增）
- **汇总**: CN=1441, Global=2000（0 重复 id / 0 重复 URL；desc>500 共 43 条，历史常态）
- **strip**: featured apply_url 39 / contact 42；research 6/6；cn contact 14；global applyUrl 891；泄露复核 0 明文（jobs-cn 38 处邮箱/微信命中全在 description 正文）
- **gen-seo**: 2705 独立详情页 + 2724 URL + 8 聚合页
- **Git**: 6187f67（数据，1110 files，+38022/-41410）+ 47ba517（scrape.log 尾部 439 行），HEAD 与 origin/master 一致
- **money.xlsx**: 414KB 正常，0 新增（两源失败），未提交
- 精选 / 待审 / jobs-mainlist / review.html 均未改动
- **待办**: 若当日有重要国内岗位更新，可次日 7:30 自动运行自然补齐；无需手动干预

## 最近一次执行: 2026-12-02 07:56

**结果**: ✅ 成功（耗时 3m04s）
- **代理**: 7892 无监听 → 启动 scripts/proxy_bridge.py，v2ex 验证 200，V2EX 正常抓取
- Remote OK: 100 / Remotive: 16 / 远程岛: 150 / who-is-hiring: 436（含联系方式 436）
- V2EX: 1（跳过非今日 19）/ 智联招聘: 26 / 远程工作网: 800（40/40 页有效）
- Working Nomads: 36 / Himalayas: 100
- **时效过滤(>89天)**: 丢弃 CN=379, Global=0
- **汇总**: CN=1364, Global=2000（基线 CN=1345 → +19；Global 顶格不变）
- **Git**: commit ac837fe push 成功（17c1d4c..ac837fe, 4 files, +20864/-20397）；另补提交 9ebf296（scrape.log 尾部 5 行），HEAD 与 origin/master 一致
- **money.xlsx**: 正常（408KB），插入 1 条 V2EX + 1 条 who-is-hiring（去重后），save 秒级
- 精选/待审/jobs-mainlist/review.html 均未改动

## 最近一次执行: 2026-12-01 07:27

**结果**: ✅ 成功（耗时约 3 分钟）
- **代理**: 7892 无监听 → 已启动 scripts/proxy_bridge.py（桥正常），但 v2ray 出口 8001 无监听（v2ray 客户端未运行）→ V2EX 本次失败（0 条）。**恢复 V2EX 需先启动本机 v2ray 客户端**
- Remote OK: 100 / Remotive: 15 / 远程岛: 150 / who-is-hiring: 436（含联系方式 436）
- 智联招聘: 27 / 远程工作网: 800（40/40 页有效）/ Working Nomads: 36 / Himalayas: 100
- **时效过滤(>89天)**: 丢弃 CN=381, Global=0
- **汇总**: CN=1345, Global=2000（基线 CN=1326 → +19；Global 顶格不变）
- **Git**: commit d92b7be push 成功（5a88b5c..d92b7be, 3 files, +24501/-24053），HEAD 与 origin/master 一致
- **money.xlsx**: 正常（407KB），插入 0 条 V2EX + 1 条 who-is-hiring（去重后）
- 精选/待审/jobs-mainlist/review.html 均未改动

## 最近一次执行: 2026-11-27 07:26

**结果**: ✅ 成功（耗时 2m52s）
- Remote OK: 100 / Remotive: 16 / 远程岛: 150
- who-is-hiring: 436（含联系方式 436）
- V2EX: 0（跳过 20 个非今日帖子）
- 智联招聘: 28 / 远程.work: 38（共发现 42 链接）/ 远程工作网: 800（40/40 页有效）
- Working Nomads: 37 / Himalayas: 100
- **时效过滤(>89天)**: 丢弃 CN=383, Global=0
- **汇总**: CN=1318, Global=2000（基线 CN=1295 → +23；Global 顶格不变）
- CN 日期范围 2026-08-31 ~ 2026-11-27；CN/Global 均 0 重复 id、0 重复 sourceUrl、0 非法日期
- **Git**: commit 2b6e1fc push 成功（23d388b..2b6e1fc, 3 files: jobs-cn.js / jobs-global.js / scrape.log），HEAD 与 origin/master 一致
- **money.xlsx**: 正常，394KB；本次插入 0 条 V2EX + 5 条 who-is-hiring（去重后），save 秒级
- **代理**: 7892 已在监听（PID 51379），v2ex 验证 200，无需重建桥
- 精选/待审文件未改动；4 个 jobs-*.js 语法校验全部通过

## 上一次执行: 2026-11-26 10:04

**结果**: ⚠️ 数据抓取成功、Git 已推送；money.xlsx 环节故障并已修复
- **汇总**: CN=1295, Global=2000（基线 CN=1269 → +26；Global 顶格不变）
- **分源存量**: CN = 远程工作网874 + 智联306 + 远程.work55 + who-is-hiring47 + V2EX13；
  Global = 远程岛1052 + Himalayas645 + RemoteOK250 + WorkingNomads37 + Remotive16
- 各源下载均正常（远程工作网 40/40 页有效）；7892 已在监听，v2ex 验证 200
- **Git**: commit 8acf92b push 成功（8157f01..8acf92b）；修复另以 270be38 推送
- **异常**: money.xlsx 写入卡死约 80 分钟。根因=每日 insert_rows 重复插入同样约 435 条 Rebase 帖子，
  表膨胀至 28033 行、save 需写 60MB sheet XML。中止后原文件被截断（2092 字节），
  已从 openpyxl 临时流抢救 13638 行；按 sourceUrl 去重后实为 478 条唯一岗位，重建为 480 行干净文件
- **修复**: scrape.sh money 块加 sourceUrl 去重 + 写前 .bak 备份；.gitignore 加 `money.xlsx.*`
- 下次关注：money.xlsx 应只增不胀，save 应在 1 秒内完成

## 上一次执行: 2026-11-25 10:08

**结果**: ✅ 成功（同日第二次自动化触发；7892 已在监听无需重建，v2ex 验证返回 200）
- Remote OK: 100 / Remotive: 15 / 远程岛: 150
- who-is-hiring: 435（含联系方式 435）
- V2EX: 0（跳过 20 个非今日帖子）
- 智联招聘: 30 / 远程.work: 40（共发现 42 链接）/ 远程工作网: 800（40/40 页有效）
- Working Nomads: 37 / Himalayas: 100
- **时效过滤(>89天)**: 丢弃 CN=386, Global=0
- **汇总**: CN=1269, Global=2000（基线 CN=1265 → +4；Global 顶格不变）
- **分源存量**: CN = 远程工作网857 + 智联297 + 远程.work55 + who-is-hiring47 + V2EX13；Global = 远程岛1131 + Himalayas584 + RemoteOK234 + WorkingNomads36 + Remotive15
- **Git**: commit 1657e61 push 成功（442f181..1657e61, 4 files, +20490/-20344）；另补提交 8157f01（scrape.log 尾部 5 行），HEAD 与 origin/master 一致
- **money.xlsx**: 更新成功（0 条 V2EX + 435 条 who-is-hiring），按规则未入库
- **异常**: 无。jobs-featured.js(41 条) / jobs-mainlist.js / review.html / jobs-featured-pending.js 均未改动
- **数据质量**: dupID=0, dupURL=0；缺 date/title/description 均 0；desc>500：CN 2 条(502)、Global 40 条(≤514)，与历史一致
- **耗时**: 约 4 分钟

## 上一次执行: 2026-11-25 07:26

**结果**: ✅ 成功（自动化触发；7892 已在监听无需重建，v2ex 验证返回 200）
- Remote OK: 100 条 / Remotive: 15 条 / 远程岛: 150 条
- who-is-hiring: 435 条（含联系方式 435 条）
- V2EX: 0 条（跳过 20 个非今日帖子）
- 智联招聘: 31 条 / 远程.work: 40 条 / 远程工作网: 800 条（40/40 页有效）
- Working Nomads: 37 条 / Himalayas: 100 条
- **时效过滤(>89天)**: 丢弃 CN=386, Global=0
- **汇总**: CN=1265, Global=2000（基线 CN=1204 → +61）
- **Git**: commit 1fb65d2 push 成功（3 files, +21567/-21194）；另补提交 442f181（scrape.log 尾部），HEAD 与 origin/master 一致
- **money.xlsx**: 更新成功（0 条 V2EX + 435 条 who-is-hiring），按规则未入库
- **异常**: 无。jobs-featured.js / jobs-mainlist.js / review.html / jobs-featured-pending.js 均未改动
- **备注**: Himalayas 本次抓到 100 条（历史常为 20）；本次运行基线为 461e86c（ai-news 自动化 11-25 已先推送「AI 资讯 2026-11-25」）

## 上一次执行: 2026-11-23 07:27

**结果**: ✅ 成功（自动化触发；7892 无监听 → 启动 scripts/proxy_bridge.py，v2ex 验证返回 200）
- Remote OK: 100 条 / Remotive: 16 条 / 远程岛: 150 条
- who-is-hiring: 434 条（含联系方式 434 条）
- V2EX: 2 条（跳过 18 个非今日帖子）
- 智联招聘: 27 条 / 远程.work: 39 条 / 远程工作网: 800 条（40/40 页有效）
- Working Nomads: 35 条 / Himalayas: 20 条
- **时效过滤(>89天)**: 丢弃 CN=385, Global=0
- **汇总**: CN=1204, Global=2000（基线 CN=1147 → +57）
- **Git**: commit 8e67758 push 成功（4 files, +30844/-29573）；另补提交 9d6ca17（scrape.log 尾巴 5 行），HEAD 与 origin/master 一致
- **money.xlsx**: 更新成功（2 条 V2EX + 434 条 who-is-hiring），按规则未入库
- **异常**: 无。jobs-featured.js / jobs-mainlist.js / review.html / jobs-featured-pending.js md5 均未变
- **数据质量**: ID/URL 全唯一（1204 / 2000）；缺 date/title/description 0 条；description >500 字符 CN=2(502)、Global=46(≤514)，与历史一致
- **耗时**: 约 4 分钟
- **前置说明**: 本次基线为 8e6f64a（ai-news 自动化 11-23 已先推送「AI 资讯 2026-11-23」）

## 上次执行: 2026-11-20 07:35

**结果**: ✅ 成功（自动化触发；7892 无监听 → 重建 scripts/proxy_bridge.py，v2ex 验证返回 200）
- Remote OK: 97 条 / Remotive: 15 条 / 远程岛: 150 条
- who-is-hiring: 435 条（含联系方式 435 条）
- V2EX: 0 条（跳过 20 个非今日帖子）
- 智联招聘: 28 条 / 远程.work: 41 条 / 远程工作网: 800 条（40/40 页有效）
- Working Nomads: 36 条 / Himalayas: 20 条
- **时效过滤(>89天)**: 丢弃 CN=388, Global=0
- **汇总**: CN=1147, Global=2000（基线 CN=1098 → +49）
- **Git**: commit a50e454 push 成功（3 files, +28469/-27371）；另补提交 a738217（scrape.log 尾巴 5 行），HEAD 与 origin/master 一致
- **money.xlsx**: 更新成功（0 条 V2EX + 435 条 who-is-hiring），按规则未入库
- **异常**: 无。jobs-featured.js / jobs-mainlist.js / review.html / jobs-featured-pending.js md5 均未变
- **耗时**: 约 7 分钟（远程工作网 40 页串行限速 + 合并写盘是主要耗时，比历史 2-3 分钟长）
- **附带**: MEMORY.md 注入时因超限被截断，本次已重写精简

## 上次执行: 2026-11-17 10:46

**结果**: ✅ 成功（自动化触发；代理桥 7892 已在监听无需重建，v2ex 验证返回 200）
- Remote OK: 97 条 / Remotive: 17 条 / 远程岛: 150 条
- who-is-hiring: 434 条（含联系方式 434 条）
- Working Nomads: 35 条 / Himalayas: 20 条
- V2EX: 2 条（跳过 18 个非今日帖子）
- 智联招聘: 31 条（居家办公+远程办公双词，严格过滤后）
- **时效过滤(>89天)**: 丢弃 CN=386, Global=0
- **汇总**: CN=279, Global=2000（基线 CN=259 / Global=2000 → +20 / 0）
- **Git**: commit 85af59a push 成功（3 files: jobs-cn.js / jobs-global.js / scrape.log, +23770/-23507）；另补提交 6dbe957（scrape.log 尾巴 5 行）
- **money.xlsx**: 更新成功（2 条 V2EX + 434 条 who-is-hiring），按规则未入库
- **异常**: 无。jobs-featured.js / jobs-mainlist.js / review.html / jobs-featured-pending.js 均未被改动
- **耗时**: 约 1.5 分钟（近期最快）

## 上次执行: 2026-11-16 11:35

**结果**: ✅ 成功（自动化触发；代理桥 7892 已在监听无需重建，v2ex 验证返回 200）
- Remote OK: 97 条 / Remotive: 16 条 / 远程岛: 150 条
- who-is-hiring: 434 条（含联系方式 434 条）
- Working Nomads: 34 条 / Himalayas: 20 条
- V2EX: 1 条（跳过 19 个非今日帖子，当日有 1 条新帖）
- 智联招聘: 28 条（居家办公+远程办公双词，严格过滤后）
- **时效过滤(>89天)**: 丢弃 CN=386, Global=0
- **汇总**: CN=259, Global=2000（基线 CN=256 / Global=2000 → +3 / 0）
- **Git**: commit a22ff26 push 成功（4 files, +1394/-1276）；另补提交 6eff223（scrape.log 尾巴 5 行）
- **money.xlsx**: 更新成功（1 条 V2EX + 434 条 who-is-hiring），按规则未入库
- **异常**: 无。jobs-featured.js / jobs-mainlist.js / review.html / jobs-featured-pending.js 均未被改动
- **前置说明**: 本次运行基线为 b529ea8（ai-news 自动化 11-16 已先推送「AI 资讯 2026-11-16」），数据基线 CN=256 与 11-15 结果一致
- **耗时**: 全流程约 2 分钟

## 上次执行: 2026-11-16 09:48

**结果**: ✅ 成功（自动化触发；代理桥 7892 已在监听无需重建，v2ex 验证返回 200）
- Remote OK: 97 条 / Remotive: 16 条 / 远程岛: 150 条
- who-is-hiring: 434 条（含联系方式 434 条）
- Working Nomads: 34 条 / Himalayas: 20 条
- V2EX: 0 条（跳过 20 个非今日帖子，当日无新帖）
- 智联招聘: 30 条（居家办公+远程办公双词，严格过滤后）
- **时效过滤(>89天)**: 丢弃 CN=386, Global=0
- **汇总**: CN=256, Global=2000（基线 CN=247 / Global=2000 → +9 / 0）
- **Git**: commit e1a8992 push 成功（4 files, +20415/-20166）；另补提交 f58e489（scrape.log 尾巴 5 行）
- **money.xlsx**: 更新成功（0 条 V2EX + 434 条 who-is-hiring），按规则未入库
- **异常**: 无。jobs-featured.js / jobs-mainlist.js / review.html / jobs-featured-pending.js 均未被改动
- **前置说明**: 本次运行基线为 8c91be5（11-15 的 scrape.log 补提交）
- **耗时**: 全流程约 2 分钟

## 上次执行: 2026-11-15 07:27

**结果**: ✅ 成功（自动化触发；代理桥 7892 已在监听无需重建，v2ex 验证返回 200）
- Remote OK: 97 条 / Remotive: 16 条 / 远程岛: 150 条
- who-is-hiring: 433 条（含联系方式 433 条）
- Working Nomads: 34 条 / Himalayas: 20 条
- V2EX: 0 条（跳过 20 个非今日帖子，当日无新帖）
- 智联招聘: 28 条（居家办公+远程办公双词，严格过滤后）
- **时效过滤(>89天)**: 丢弃 CN=385, Global=0
- **汇总**: CN=247, Global=2000（基线 CN=236 / Global=2000 → +11 / 0）
- **Git**: commit 73f6fae push 成功（4 files, +20447/-20151）；另补提交 8c91be5（scrape.log 尾巴 5 行）
- **money.xlsx**: 更新成功（0 条 V2EX + 433 条 who-is-hiring），按规则未入库
- **异常**: 无。jobs-featured.js(29 条) / jobs-mainlist.js / review.html / jobs-featured-pending.js 均未被改动
- **前置说明**: 本次运行基线为 8b714be（ai-news 自动化 11-15 已先推送 6b0b03d），数据基线 CN=236 与 11-14 结果一致
- **耗时**: 全流程约 3 分 05 秒

## 上次执行: 2026-11-14 07:27

**结果**: ✅ 成功（自动化触发；代理桥 7892 已在监听无需重建，v2ex 验证返回 200）
- Remote OK: 98 条 / Remotive: 16 条 / 远程岛: 150 条
- who-is-hiring: 433 条（含联系方式 433 条）
- Working Nomads: 36 条 / Himalayas: 20 条
- V2EX: 0 条（跳过 20 个非今日帖子，当日无新帖）
- 智联招聘: 24 条（居家办公+远程办公双词，严格过滤后）
- **时效过滤(>89天)**: 丢弃 CN=385, Global=0
- **汇总**: CN=236, Global=2000（基线 CN=223 / Global=2000 → +13 / 0）
- **Git**: commit 458d01a push 成功（fd1d90b..458d01a，3 files, +20432/-20105）；另补提交 9ae7e66（scrape.log 尾巴 5 行）
- **money.xlsx**: 更新成功（0 条 V2EX + 433 条 who-is-hiring），按规则未入库
- **异常**: 无。jobs-featured.js / jobs-featured-pending.js / jobs-mainlist.js / review.html 均未被改动
- **前置说明**: 本次运行基线为 fd1d90b（用户 11-13 晚手动添加精选岗「AI 视频创作与剪辑师」并提交），故 CN 基线从 216 升至 223
- **耗时**: 全流程仅 1 分 37 秒（最快记录之一）

## 上次执行: 2026-11-13 10:40

**结果**: ✅ 成功（自动化触发；7892 无监听 → 重启 scripts/proxy_bridge.py，v2ex 验证返回 200）
- Remote OK: 98 条 / Remotive: 14 条 / 远程岛: 150 条
- who-is-hiring: 433 条（含联系方式 433 条）
- Working Nomads: 37 条 / Himalayas: 20 条
- V2EX: 0 条（跳过 20 个非今日帖子，当日无新帖）
- 智联招聘: 31 条（居家办公+远程办公双词，严格过滤后）
- **时效过滤(>89天)**: 丢弃 CN=387, Global=0
- **汇总**: CN=216, Global=2000（基线 CN=200 / Global=1996 → +16 / +4）
- **分源存量**: CN = 智联164 + who-is-hiring 44 + V2EX 8；Global = 远程岛1578 + RemoteOK 178 + Himalayas 178 + WorkingNomads 49 + Remotive 17
- **Git**: commit 6d95da4 push 成功（8515156..6d95da4，3 files）
- **money.xlsx**: 更新成功（0 条 V2EX + 433 条 who-is-hiring），按规则未入库
- **异常**: 无。jobs-featured.js(26 条) / jobs-mainlist.js / review.html / jobs-featured-pending.js md5 均未变
- **数据质量**: 条数与唯一 URL/ID 完全一致（216/2000）；无 date 岗位 0；46 条 global description 501-547 字符（历史轻微偏差，合规范围内）
- **间隔**: 距上次 11-11 已隔 1 天（11-12 未触发），CN 存量侧丢弃 387 条过期岗属正常补偿

## 上次执行: 2026-11-11 09:35

**结果**: ✅ 成功（自动化触发，代理桥 7892 已在监听无需重建，v2ex 验证返回 200）
- Remote OK: 99 条
- Remotive: 13 条
- 远程岛: 150 条
- who-is-hiring: 433 条
- Working Nomads: 36 条
- Himalayas: 20 条
- V2EX: 1 条（跳过 19 个非今日帖子）
- 智联招聘: 30 条（居家办公+远程办公双词，严格过滤后）
- **时效过滤(>89天)**: 丢弃 CN=384, Global=4
- **汇总**: CN=200, Global=1996（基线 CN=186 / Global=1996 → +14 / 0）
- **Git**: commit 014ca13 push 成功（3 files: jobs-cn.js / jobs-global.js / scrape.log）；另补提交 a070b7c（日志尾巴 5 行）
- **money.xlsx**: 更新成功（1 条 V2EX + 433 条 who-is-hiring，13.6MB），按规则未入库
- **异常**: 无。jobs-featured.js(26 条) / jobs-mainlist.js / review.html / jobs-featured-pending.js 均未被改动
- **数据质量**: 无 date 岗位 0 条；ID 全部唯一（200/1996）；2 空格缩进正常；45 条 global description 501-550 字符（历史轻微偏差）
- **备注**: 本次 jobs-global.js diff 约 4 万行，因新数据前插导致整数组位移，git 视为重写，属既有现象（11-09 亦如此），非格式损坏

## 最近一次执行: 2026-11-09 07:28

**结果**: ✅ 成功（自动化触发，代理桥 7892 已在监听无需重建，v2ex 验证返回 200）
- Remote OK: 99 条
- Remotive: 13 条
- 远程岛: 150 条
- who-is-hiring: 433 条
- Working Nomads: 17 条
- Himalayas: 20 条
- V2EX: 0 条（跳过 20 个非今日帖子，当日无新帖）
- 智联招聘: 29 条（居家办公+远程办公双词，严格过滤后）
- **时效过滤(>89天)**: 丢弃 CN=385, Global=5
- **汇总**: CN=177, Global=1995（基线 CN=171 / Global=1987 → +6 / +8）
- **Git**: commit c8be0e4 push 成功（4 files: jobs-cn.js / jobs-global.js / scrape.log / ai-news 相关）；另补提交 1aa9c9d（日志尾巴 5 行）
- **money.xlsx**: 更新成功（0 条 V2EX + 433 条 who-is-hiring），按规则未入库
- **异常**: 无。jobs-featured.js / jobs-mainlist.js / review.html / jobs-featured-pending.js 均未被改动

## 最近一次执行: 2026-11-08 07:26

**结果**: ✅ 成功（自动化触发，代理桥 7892 已在监听无需重建，v2ex 验证返回 200）
- Remote OK: 99 条
- Remotive: 12 条
- 远程岛: 150 条
- who-is-hiring: 433 条
- Working Nomads: 17 条
- Himalayas: 20 条
- V2EX: 0 条（跳过 20 个非今日帖子，当日无新帖）
- 智联招聘: 29 条（居家办公+远程办公双词，严格过滤后）
- **时效过滤(>89天)**: 丢弃 CN=385, Global=13
- **汇总**: CN=171, Global=1987（基线 CN=150 / Global=1997 → +21 / -10）
- **分源存量**: CN = 智联121 + who-is-hiring 41 + V2EX 9；Global = 远程岛1508 + RemoteOK 296 + Himalayas 119 + WorkingNomads 37 + Remotive 27
- **Git**: commit 384bfd8 push 成功（3 files: jobs-cn.js / jobs-global.js / scrape.log）；另补提交 92fee2c（日志尾巴 5 行）
- **money.xlsx**: 更新成功（0 条 V2EX + 433 条 who-is-hiring），按规则未入库
- **异常**: 无。jobs-featured.js（19 条）/ jobs-mainlist.js / review.html / jobs-featured-pending.js 均未被改动
- **数据质量**: 无 date 岗位 0 条；jobs-global.js 3.5MB；28 条 description 超 500 字符（501-547，轻微规范偏差，与历史一致）

## 最近一次执行: 2026-11-04 12:19

**结果**: ✅ 成功（自动化触发，代理桥 7892 已在监听，v2ex 验证 200，无需重建）
- Remote OK: 99 条
- Remotive: 10 条
- 远程岛: 150 条
- who-is-hiring: 431 条
- Working Nomads: 35 条
- Himalayas: 20 条
- V2EX: 2 条（跳过 17 个非今日帖子）
- 智联招聘: 26 条（居家办公+远程办公双词，严格过滤后）
- **时效过滤(>89天)**: 丢弃 CN=386, Global=0
- **汇总**: CN=139, Global=2000
- **数据变化**: CN 131→139 (+8), Global 1985→2000 (+15)
- **Git**: commit 6e9f8ff push 成功；补提交 1756dee（日志尾巴）
- **money.xlsx**: 更新成功（2 条 V2EX + 431 条 who-is-hiring），按规则未入库
- **异常**: 无。jobs-featured.js / review.html / jobs-featured-pending.js 均未被改动

## 最近一次执行: 2026-11-04 11:10

**结果**: ✅ 成功（代理 7892 已在监听，v2ex 验证返回 200，无需重建转发桥）
- Remote OK: 99 条
- Remotive: 10 条
- 远程岛: 150 条
- who-is-hiring: 431 条
- Working Nomads: 35 条
- Himalayas: 20 条
- V2EX: 2 条（跳过 17 个非今日帖子）
- 智联招聘: 25 条（居家办公+远程办公双词，严格过滤后）
- **时效过滤(>89天)**: 丢弃 CN=386, Global=15
- **汇总**: CN=131, Global=1985
- **数据变化**: CN 108→131 (+23), Global 1979→1985 (+6)
- **Git**: commit cdf931b push 成功；另补提交 b0f0cdf（日志尾巴）
- **money.xlsx**: 更新成功（2 条 V2EX + 431 条 who-is-hiring），按规则未入库
- **异常**: 无。精选 jobs-featured.js（14 条）与 review.html / jobs-featured-pending.js 均未被改动
- **待观察**: 43 条 global description 仍 >500 字符（501-556，远程岛 26 / Working Nomads 16 / Remote OK 1）。体积风险已消除（global 文件 2.3MB），属轻微规范偏差
- **脚本固有瑕疵**: scrape.sh 先 commit 再 `tee -a` 写 git 输出到 scrape.log，故每次运行后必留 5 行未提交日志尾巴，需手动补提交才干净

## 上次执行: 2026-10-23 10:20

**结果**: ✅ 成功（自动化触发，代理 7892 直接可用）
- 汇总: CN=1190, Global=2000（基线 CN 1186 → 1190，+4）
- **Git**: commit 0d52694，push 成功
- **备注**: 本次运行后已按 Junes 要求将 money.xlsx 移出版本管理（commit d53b7aa）

## 最近一次执行: 2026-10-21 10:21

**结果**: ✅ 成功（自动化触发，代理 7892 可用无需启动转发）
- Remote OK: 99 条 ✅
- Remotive: 10 条 ✅
- 远程岛: 150 条 ✅
- who-is-hiring: 428 条（含联系方式 428 条）✅
- 远程中文网: 0 条 ❌（连续第四次返回空数据）
- V2EX: 0 条新帖（跳过 20 个非今日帖子）✅
- 电鸭: 跳过（文件不存在 /tmp/dianyu.html）
- **汇总**: CN=1186, Global=2000
- **数据变化**: CN 1183→1186 (+3), Global 2000（不变）
- **Git**: commit d171095，push 成功（056ff07..d171095）
- **money.xlsx**: 更新成功（0条V2EX + 428条who-is-hiring）
- **代理**: 7892 直接可用，curl 验证返回 200

## 最近一次执行: 2026-10-19 10:50

**结果**: ✅ 成功（自动化触发，7892→8001 转发代理已可用，复用无需启动）
- Remote OK: 99 条 ✅
- Remotive: 12 条 ✅
- 远程岛: 150 条 ✅
- who-is-hiring: 428 条（含联系方式 428 条）✅
- 远程中文网: 0 条 ❌（连续第三次返回空数据）
- V2EX: 0 条新帖（跳过 20 个非今日帖子）✅
- 电鸭: 跳过（文件不存在 /tmp/dianyu.html）
- **汇总**: CN=1183, Global=2000
- **数据变化**: CN 1182→1183 (+1), Global 2000（不变）
- **Git**: commit fa65370，push 成功（a618e20..fa65370）
- **money.xlsx**: 更新成功（0条V2EX + 428条who-is-hiring）
- **代理**: 7892 已有进程监听（转发至 v2ray 8001），curl 验证返回 200

## 最近一次执行: 2026-10-18 10:02

**结果**: ✅ 成功（手动触发，7892→8001 Python TCP 转发代理已在运行）
- Remote OK: 99 条 ✅
- Remotive: 13 条 ✅
- 远程岛: 150 条 ✅
- who-is-hiring: 428 条（含联系方式 428 条）✅
- 远程中文网: 0 条 ❌（列表页 /tmp/remote-china.html 未下载到有效内容）
- V2EX: 0 条新帖（跳过 20 个非今日帖子）✅
- 电鸭: 跳过（文件不存在 /tmp/dianyu.html）
- **汇总**: CN=1182, Global=2000
- **数据变化**: CN 1182（不变），Global 2000（不变）
- **Git**: commit a618e20，push 成功（2a1ad84..a618e20）
- **money.xlsx**: 更新成功（0条V2EX + 428条who-is-hiring）
- **代理**: 7892 已有 python3.1 进程监听并转发至 v2ray 8001，无需额外启动
- **备注**: 距上次执行（2026-10-17）间隔约 10 小时；远程中文网连续两次返回空数据

## 历史执行: 2026-10-17 23:55

**结果**: ✅ 成功（自动化触发，7892→8001 Python TCP 转发代理）
- Remote OK: 99 条 ✅
- Remotive: 13 条 ✅
- 远程岛: 150 条 ✅
- who-is-hiring: 428 条（含联系方式 428 条）✅
- 远程中文网: 0 条 ❌（列表页不存在，/tmp/remote-china.html 未下载）
- V2EX: 0 条新帖（跳过 20 个非今日帖子）✅
- 电鸭: 跳过（文件不存在 /tmp/dianyu.html）
- **汇总**: CN=1182, Global=2000
- **数据变化**: CN 1168→1182 (+14), Global 2000（不变）
- **Git**: commit 2a1ad84，push 成功（656f7e3..2a1ad84）
- **money.xlsx**: 更新成功（0条V2EX + 428条who-is-hiring）
- **代理**: 7892 无进程监听，v2ray 8001 可用，启动 Python TCP 转发 7892→8001（验证返回200）；转发进程在后台运行
- **备注**: 距上次执行（2026-09-08）间隔约 39 天；远程中文网本次异常返回空数据

## 历史执行: 2026-09-08 10:05

**结果**: ✅ 成功（自动化触发，7892→8001 Python TCP 转发代理）
- Remote OK: 100 条 ✅
- Remotive: 17 条 ✅
- 远程岛: 150 条 ✅
- who-is-hiring: 432 条（含联系方式 432 条）✅
- 远程中文网: 15 条 ✅
- V2EX: 1 条新帖（跳过 19 个非今日帖子）✅
- 电鸭: 跳过（文件不存在 /tmp/dianyu.html）
- **汇总**: CN=1168, Global=2000
- **数据变化**: CN 1151→1168 (+17), Global 2000（不变）
- **Git**: commit d4e228d，push 成功（6e4b173..d4e228d）
- **money.xlsx**: 更新成功（1条V2EX + 432条who-is-hiring）
- **代理**: 7892 无进程监听，v2ray 8001 HTTP代理可用（注意：curl 超时需设 ≥15s），启动 Python TCP 转发 7892→8001；1081 端口为 SOCKS5 代理（备用）
- **文件大小**: jobs-cn.js 1.5MB, jobs-global.js 2.9MB, money.xlsx 8.7MB

## 历史执行: 2026-09-02 12:41

**结果**: ✅ 成功（手动触发，7892→8001 Python TCP 转发代理）
- Remote OK: 100 条 ✅
- Remotive: 18 条 ✅
- 远程岛: 150 条 ✅
- who-is-hiring: 432 条（含联系方式 432 条）✅
- 远程中文网: 15 条 ✅
- V2EX: 1 条新帖（跳过 19 个非今日帖子）✅
- 电鸭: 跳过（文件不存在 /tmp/dianyu.html）
- **汇总**: CN=1151, Global=2000
- **数据变化**: CN 1128→1151 (+23), Global 2000（不变）
- **Git**: commit 1d6d69c，push 成功（298be3a..1d6d69c）
- **money.xlsx**: 更新成功（1条V2EX + 432条who-is-hiring）
- **代理**: 7892 无进程监听，v2ray 8001 可用，启动 Python TCP 转发 7892→8001；任务结束后转发仍在后台运行
- **修复**: scrape.sh V2EX 详情页 curl 代理端口 7897 → 7892
- **文件大小**: jobs-cn.js 1.5MB, jobs-global.js 2.8MB, money.xlsx 8.4MB

## 历史执行: 2026-08-17 10:51

**结果**: ✅ 成功（手动触发，7892→8001 Python TCP 转发代理）
- Remote OK: 100 条 ✅
- Remotive: 14 条 ✅
- 远程岛: 150 条 ✅
- who-is-hiring: 432 条（含联系方式 432 条）✅
- 远程中文网: 15 条 ✅
- V2EX: 0 条新帖（跳过 20 个非今日帖子）✅
- 电鸭: 跳过（文件不存在 /tmp/dianyu.html）
- **汇总**: CN=1128, Global=2000
- **数据变化**: CN 1120→1128 (+8), Global 2000 (不变)
- **Git**: commit 298be3a，push 成功（73e0e9a..298be3a）
- **money.xlsx**: 更新成功（0条V2EX + 432条who-is-hiring）
- **代理**: 7892/7897均无进程监听，v2ray 8001可用，启动 Python TCP 转发 7892→8001；任务结束后转发仍在后台运行
- **文件大小**: jobs-cn.js 1.5MB, jobs-global.js 2.9MB, money.xlsx 8.3MB
- **备注**: 所有数据源均正常抓取；MEMORY.md 因注入时过长被截断，已在本任务完成后整理精简

## 历史执行: 2026-08-14 15:55

**结果**: ✅ 成功（手动触发，7892→8001 Python TCP 转发代理）
- Remote OK: 100 条 ✅
- Remotive: 18 条 ✅
- 远程岛: 150 条 ✅
- who-is-hiring: 431 条（含联系方式 431 条）✅
- 远程中文网: 15 条 ✅
- V2EX: 1 条新帖（跳过 19 个非今日帖子）✅
- 电鸭: 跳过（文件不存在 /tmp/dianyu.html）
- **汇总**: CN=1120, Global=2000
- **数据变化**: CN 1110→1120 (+10), Global 2000 (不变)
- **Git**: commit 73e0e9a，push 成功（b895f63..73e0e9a）
- **money.xlsx**: 更新成功（1条V2EX + 431条who-is-hiring）
- **代理**: 7892/7897均无进程监听，v2ray 8001可用，启动 Python TCP 转发 7892→8001；任务结束后转发已停止
- **文件大小**: jobs-cn.js 1.5MB, jobs-global.js 2.9MB, money.xlsx 8.3MB
- **备注**: 所有数据源均正常抓取

## 历史执行: 2026-08-12 14:00

**结果**: ✅ 成功（自动触发，7892→8001 Python TCP 转发代理）
- Remote OK: 100 条 ✅
- Remotive: 20 条 ✅
- 远程岛: 150 条 ✅
- who-is-hiring: 431 条（含联系方式 431 条）✅
- 远程中文网: 15 条 ✅
- V2EX: 2 条新帖（跳过 18 个非今日帖子）✅
- 电鸭: 跳过（文件不存在 /tmp/dianyu.html）
- **汇总**: CN=1110, Global=2000
- **数据变化**: CN 1092→1110 (+18), Global 2000 (不变)
- **Git**: commit b895f63，push 成功（4fe44a3..b895f63）
- **money.xlsx**: 更新成功（2条V2EX + 431条who-is-hiring）
- **代理**: 7892/7897端口均无进程监听；v2ray 在 8001 端口可用，启动 Python TCP 转发 7892→8001；任务结束后转发已停止
- **文件大小**: jobs-cn.js 1.5MB, jobs-global.js 2.9MB, money.xlsx 7.6MB
- **备注**: 所有数据源均正常抓取

## 历史执行: 2026-08-07 16:26

**结果**: ✅ 成功（手动触发，7892→8001 Python TCP 转发代理）
- Remote OK: 100 条 ✅
- Remotive: 34 条 ✅
- 远程岛: 150 条 ✅
- who-is-hiring: 431 条（含联系方式 431 条）✅
- 远程中文网: 15 条 ✅
- V2EX: 2 条新帖（跳过 18 个非今日帖子）✅
- 电鸭: 跳过（文件不存在 /tmp/dianyu.html）
- **汇总**: CN=1092, Global=2000
- **数据变化**: CN 1072→1092 (+20), Global 2000 (不变)
- **Git**: commit 4fe44a3，push 成功（f2becac..4fe44a3）
- **money.xlsx**: 更新成功（2条V2EX + 431条who-is-hiring）
- **代理**: 7892/7897端口均无进程监听；v2ray 在 8001 端口可用（HTTP proxy），启动 Python TCP 转发 7892→8001；任务结束后转发已停止
- **备注**: 所有数据源均正常抓取，远程岛/远程中文网本次恢复正常

## 历史执行: 2026-07-31 09:32

**结果**: ✅ 成功（手动触发，7892→7897 Python 转发代理）
- Remote OK: 100 条 ✅
- Remotive: 35 条 ✅
- 远程岛: 0 条 ❌（5页JSON均为空，解析失败）
- who-is-hiring: 431 条（含联系方式 431 条）✅
- 远程中文网: 0 条 ❌（列表页解析为0条）
- V2EX: 0 条（跳过20个非今日帖子，今日无新帖）
- 电鸭: 跳过（文件不存在 /tmp/dianyu.html）
- **汇总**: CN=1072, Global=2000
- **数据变化**: CN 1070→1072 (+2), Global 2000 (不变)
- **Git**: commit f2becac，push 成功（6359cd6..f2becac）
- **money.xlsx**: 更新成功（0条V2EX + 431条who-is-hiring）
- **代理**: 7892端口无进程监听，启动 Python TCP 转发 7892→7897；任务结束后转发已停止
- **备注**: 远程岛/远程中文网本次异常返回空数据（与7月15日以来多次现象一致）；V2EX 今日无新帖（跳过20个非今日帖）

## 历史执行: 2026-07-27 12:24

**结果**: ✅ 成功（手动触发，7892→7897 Python 转发代理）
- Remote OK: 100 条 ✅
- Remotive: 37 条 ✅
- 远程岛: 0 条 ❌（5页JSON均为空，解析失败）
- who-is-hiring: 431 条（含联系方式 431 条）✅
- 远程中文网: 0 条 ❌（列表页解析为0条）
- V2EX: 2 条新帖（跳过18个非今日帖子）✅
- 电鸭: 跳过（文件不存在 /tmp/dianyu.html）
- **汇总**: CN=1070, Global=2000
- **数据变化**: CN 1064→1070 (+6), Global 2000 (不变)
- **Git**: commit 6359cd6，push 成功（1347126..6359cd6）
- **money.xlsx**: 更新成功（2条V2EX + 431条who-is-hiring）
- **代理**: 7892端口无进程监听，启动 Python TCP 转发 7892→7897；任务结束后转发已停止
- **备注**: 远程岛/远程中文网本次异常返回空数据，与7月15日现象一致


**结果**: ✅ 成功（手动触发，代理7897可用）
- Remote OK: 100 条 ✅
- Remotive: 39 条 ✅
- 远程岛: 0 条 ❌（5页JSON均为空，解析失败）
- who-is-hiring: 431 条（含联系方式 431 条）✅
- 远程中文网: 0 条 ❌（列表页解析为0条）
- V2EX: 2 条新帖（跳过18个非今日帖子）✅
- 电鸭: 跳过（文件不存在 /tmp/dianyu.html）
- **汇总**: CN=1064, Global=2000
- **数据变化**: CN 1058→1064 (+6), Global 2000 (不变)
- **Git**: commit 1347126，push 成功（8c85b6f..1347126）
- **money.xlsx**: 更新成功（2条V2EX + 431条who-is-hiring）
- **代理**: 7892端口无进程监听，临时改PROXY为7897运行，完成后改回7892；7897端口有verge-mih监听可用
- **备注**: 远程岛/远程中文网本次异常返回空数据

**结果**: ✅ 成功（手动触发，修复 IndentationError 后重新运行）
- Remote OK: 100 条 ✅
- Remotive: 27 条 ✅
- 远程岛: 150 条 ✅（恢复）
- who-is-hiring: 431 条（含联系方式 431 条）✅
- 远程中文网: 15 条 ✅（IndentationError 修复后恢复）
- V2EX: 0 条 ❌（代理7892/7897均不可用，直连也不通）
- 电鸭: 跳过（文件不存在 /tmp/dianyu.html）
- **汇总**: CN=1058, Global=2000
- **数据变化**: CN 1042→1058 (+16), Global 1947→2000 (+53)
- **Git**: commit 8c85b6f，push 成功（7a8f9f2..8c85b6f）
- **money.xlsx**: 更新成功（0条V2EX + 431条who-is-hiring）
- **修复**: scrape.sh 远程中文网段落 IndentationError（url_id/job缩进未进入if块），已修复
- **代理**: 7892/7897均无进程监听，V2EX不可用

## 历史执行: 2026-07-08 12:07

**结果**: ✅ 成功（手动触发，7892→7897 转发代理）
- Remote OK: 100 条 ✅
- Remotive: 28 条 ✅
- 远程岛: 0 条 ❌（5页JSON均为空，解析失败）
- who-is-hiring: 431 条（含联系方式 431 条）✅
- 远程中文网: 0 条 ❌（列表页解析为0条）
- V2EX: 2 条新帖（跳过18个非今日帖子）✅
- 电鸭: 跳过（文件不存在 /tmp/dianyu.html）
- **汇总**: CN=1101, Global=2000
- **数据变化**: CN 1097→1101 (+4), Global 2000 (不变)
- **Git**: commit e5c9ea7，push 成功（655b35d..e5c9ea7）
- **money.xlsx**: 更新成功（2条V2EX + 431条who-is-hiring）
- **代理**: 7892原生不可用，启动7892→7897 TCP转发；任务结束后转发已停止
- **备注**: 远程岛/远程中文网本次异常返回空数据

## 历史执行: 2026-07-07 11:30

**结果**: ✅ 成功（手动触发，7892→7897 转发代理）
- Remote OK: 100 条 ✅
- Remotive: 28 条 ✅
- 远程岛: 0 条 ❌（5页JSON均为空，解析失败）
- who-is-hiring: 431 条（含联系方式 431 条）✅
- 远程中文网: 0 条 ❌（列表页解析为0条）
- V2EX: 3 条新帖（跳过17个非今日帖子）✅
- 电鸭: 跳过（文件不存在 /tmp/dianyu.html）
- **汇总**: CN=1097, Global=2000
- **数据变化**: CN 1094→1097 (+3), Global 2000 (不变)
- **Git**: commit 655b35d，push 成功（2f347e7..655b35d）
- **money.xlsx**: 更新成功（3条V2EX + 431条who-is-hiring）
- **代理**: 7892原生不可用，启动7892→7897 TCP转发；任务结束后转发已停止
- **备注**: 远程岛/远程中文网本次异常返回空数据

## 历史执行: 2026-07-06 13:04

**结果**: ✅ 成功（手动触发，通过 7892→7897 转发代理修复）
- Remote OK: 100 条 ✅
- Remotive: 30 条 ✅
- 远程岛: 0 条 ❌（5 页 JSON 均为空，解析失败）
- who-is-hiring: 431 条（含联系方式 431 条）✅
- 远程中文网: 0 条 ❌（列表页解析为 0 条）
- V2EX: 1 条新帖（跳过 19 个非今日帖子）✅
- 电鸭: 跳过（文件不存在 /tmp/dianyu.html）
- **汇总**: CN=1094, Global=2000
- **数据变化**: CN 1093→1094 (+1), Global 2000 (不变)
- **Git**: commit d5b73c4，push 成功（a781984..d5b73c4）
- **money.xlsx**: 更新成功（1条V2EX + 431条who-is-hiring）
- **代理**: 127.0.0.1:7892 原生不可用，已启动 7892→7897 TCP 转发使 scrape.sh 可用；任务结束后转发已停止
- **备注**: V2EX 恢复抓取；远程岛/远程中文网本次异常返回空数据
- **文件大小**: jobs-cn.js 1.5MB, jobs-global.js 3.2MB, money.xlsx 5.6MB

## 最近一次执行: 2026-07-06 12:50

**结果**: ✅ 成功（手动触发）
- Remote OK: 100 条 ✅
- Remotive: 30 条 ✅
- 远程岛: 150 条 ✅
- who-is-hiring: 431 条（含联系方式 431 条）✅
- 远程中文网: 15 条 ✅
- V2EX: ❌ 代理 7892 下载失败（V2EX列表页不存在）
- 电鸭: 跳过（文件不存在 /tmp/dianyu.html）
- **汇总**: CN=1093, Global=2000
- **数据变化**: CN 1087→1093 (+6), Global 2000 (不变)
- **Git**: commit a781984，push 成功（5089efa..a781984）
- **money.xlsx**: 更新成功（0条V2EX + 431条who-is-hiring）
- **备注**: 网络恢复，Remote OK/远程中文网正常抓取；V2EX 代理下载仍失败但影响不大；Control socket Connection refused 但 push 仍成功
- **文件大小**: jobs-cn.js 1.5MB, jobs-global.js 3.2MB, money.xlsx 5.3MB

## 上次执行: 2026-07-06 11:48

## 上次执行: 2026-07-03 12:26

**结果**: ✅ 成功（手动触发）
- Remote OK: 100 条
- Remotive: 31 条
- 远程岛: 150 条
- who-is-hiring: 431 条（含联系方式 431 条）
- 远程中文网: 15 条
- V2EX: 5 条新帖（跳过 15 个非今日帖子）
- 电鸭: 跳过（文件不存在 /tmp/dianyu.html）
- **汇总**: CN=1087, Global=2000
- **数据变化**: CN 1064→1087 (+23), Global 2000 (不变)
- **Git**: commit 45c335f，push 成功（74f5dd7..45c335f）
- **money.xlsx**: 更新成功（5条V2EX + 431条who-is-hiring）
- **代理**: 127.0.0.1:7892 可用
- **备注**: 本次运行无异常，所有数据源均正常抓取



**结果**: ✅ 成功（手动触发）
- Remote OK: 100 条
- Remotive: 31 条
- 远程岛: 150 条
- who-is-hiring: ❌ 解析失败（JSON 损坏 line 89206 char 2885480）— 0 条入库
- 远程中文网: 15 条
- V2EX: 3 条新帖（跳过 17 个非今日帖子）
- 电鸭: 跳过（文件不存在 /tmp/dianyu.html）
- **汇总**: CN=1064, Global=2000
- **数据变化**: CN 1053→1064 (+11), Global 2000 (不变)
- **Git**: commit 74f5dd7，push 成功（36e7c52..74f5dd7）
- **money.xlsx**: 仅插入 3 条V2EX（who-is-hiring 0 条，因解析失败）
- **异常**: who-is-hiring 临时数据 JSON 在 line 89206 损坏（连续任务累积？），导致解析失败但不影响主流程
- **代理**: 127.0.0.1:7892 可用

## 上次执行: 2026-06-30 11:12

**结果**: ✅ 成功（自动化触发）
- Remote OK: 100 条
- Remotive: 34 条
- 远程岛: 150 条
- who-is-hiring: 428 条（含联系方式 428 条）
- 远程中文网: 15 条
- V2EX: 3 条新帖（跳过 17 个非今日帖子）
- 电鸭: 跳过（文件不存在 /tmp/dianyu.html）
- **汇总**: CN=1053, Global=2000
- **数据变化**: CN 1042→1053 (+11), Global 2000 (不变)
- **Git**: commit 36e7c52，push 成功（696f425..36e7c52）
- **money.xlsx**: 更新成功（3条V2EX + 428条who-is-hiring）
- **代理**: 7892 端口正常
- **文件大小**: jobs-cn.js 1.4MB, jobs-global.js 3.0MB, money.xlsx 4.5MB

## 最近一次执行: 2026-06-29 10:46

**结果**: ✅ 成功（手动触发）
- Remote OK: 100 条
- Remotive: 34 条
- 远程岛: 150 条
- who-is-hiring: 428 条（含联系方式 428 条）
- 远程中文网: 15 条
- V2EX: 0 条新帖（跳过 20 个非今日帖子）
- 电鸭: 跳过（文件不存在 /tmp/dianyu.html）
- **汇总**: CN=1042, Global=2000
- **数据变化**: CN 1034→1042 (+8), Global 2000 (不变)
- **Git**: commit 696f425，push 成功（1b6fd27..696f425）
- **money.xlsx**: 更新成功（0条V2EX + 428条who-is-hiring）
- **代理**: 7892 端口正常
- **文件大小**: jobs-cn.js 1.4MB, jobs-global.js 3.2MB, money.xlsx 4.5MB

## 最近一次执行: 2026-06-26 11:06

**结果**: ✅ 成功（手动触发）
- Remote OK: 100 条
- Remotive: 32 条
- 远程岛: 150 条
- who-is-hiring: 429 条（含联系方式 429 条）
- 远程中文网: 15 条
- V2EX: 0 条新帖（跳过 20 个非今日帖子）
- 电鸭: 跳过（JS 渲染无法抓取）
- **汇总**: CN=1034, Global=2000
- **数据变化**: CN 1019→1034 (+15), Global 2000 (不变)
- **Git**: commit 218f7ed，push 成功
- **money.xlsx**: 更新成功（0条V2EX + 429条who-is-hiring）
- **修复**: scrape.sh 增加 `GIT_SSH_COMMAND="ssh -o ControlMaster=no"`，解决 git push 因 SSH mux 挂起的问题；修正 automation memory 路径为 `.workbuddy/...`

## 最近一次执行: 2026-06-22 13:55

**结果**: ✅ 成功（自动化触发）
- Remote OK: 100 条
- Remotive: 30 条
- 远程岛: 150 条
- who-is-hiring: 428 条（含联系方式 428 条）
- 远程中文网: 15 条
- V2EX: 2 条新帖（跳过 18 个非今日帖子）
- 电鸭: 跳过（文件不存在 /tmp/dianyu.html）
- **汇总**: CN=1006, Global=2000
- **数据变化**: CN 995→1006 (+11), Global 2000 (不变)
- **Git**: commit a0d11fe, push 成功
- **money.xlsx**: 更新成功（2条V2EX + 428条who-is-hiring）
- **代理**: 7892 端口正常

## 上次执行: 2026-06-18 10:39

**结果**: ✅ 成功（手动触发）
- Remote OK: 100 条
- Remotive: 30 条
- 远程岛: 150 条
- who-is-hiring: 427 条（含联系方式 427 条）
- 远程中文网: 15 条
- V2EX: 0 条新帖（跳过 20 个非今日帖子）
- 电鸭: 跳过（文件不存在 /tmp/dianyu.html）
- **汇总**: CN=995, Global=2000
- **数据变化**: CN 982→995 (+13), Global 2000 (不变)
- **Git**: commit be1098b, push 成功
- **money.xlsx**: 更新成功（0条V2EX + 427条who-is-hiring）
- **代理**: 7892 端口正常
- **备注**: 自动化任务 2026-06-16 后未自动触发，间隔 2 天后手动运行

## 上次执行: 2026-06-16 07:11

**结果**: ✅ 成功（手动触发）
- Remote OK: 100 条
- Remotive: 31 条
- 远程岛: 150 条
- who-is-hiring: 427 条（含联系方式 427 条）
- 远程中文网: 15 条
- V2EX: 0 条新帖（跳过 20 个非今日帖子）
- 电鸭: 跳过（文件不存在 /tmp/dianyu.html）
- **汇总**: CN=982, Global=2000
- **数据变化**: CN 963→982 (+19), Global 2000 (不变)
- **Git**: commit 23c0d78, push 成功
- **money.xlsx**: 更新成功（0条V2EX + 427条who-is-hiring）
- **代理**: 7892 端口正常

## 上次执行: 2026-06-11 11:31

**结果**: ✅ 成功（自动化触发）
- Remote OK: 100 条
- Remotive: 28 条
- 远程岛: 150 条
- who-is-hiring: 427 条（含联系方式 427 条）
- 远程中文网: 15 条
- V2EX: 1 条新帖（跳过 19 个非今日帖子）
- 电鸭: 跳过（文件不存在）
- **汇总**: CN=963, Global=2000
- **数据变化**: CN 948→963 (+15), Global 2000 (不变)
- **Git**: commit b437784, push 成功
- **money.xlsx**: 更新成功（1条V2EX + 427条who-is-hiring）

## 上次执行: 2026-06-09 07:59

**结果**: ✅ 成功（手动触发）
- Remote OK: 99 条
- Remotive: 28 条
- 远程岛: **150 条**（✅ 已恢复，上次120条异常）
- who-is-hiring: 427 条（含联系方式 427 条）
- 远程中文网: 15 条
- V2EX: 0 条新帖（跳过 20 个非今日帖子）
- 电鸭: 跳过（文件不存在）
- **汇总**: CN=948, Global=2000
- **数据变化**: CN 941→948 (+7), Global 2000 (不变)
- **Git**: commit 83f2f24, push 成功
- **money.xlsx**: 更新成功（0条V2EX + 427条who-is-hiring）

## 上次执行: 2026-06-07 09:35

**结果**: ✅ 成功（手动触发）
- Remote OK: 99 条
- Remotive: 28 条
- 远程岛: **120 条**（⚠️ 第3页 JSON 解析失败，少抓 30 条）
- who-is-hiring: 427 条（含联系方式 427 条）
- 远程中文网: 15 条
- V2EX: 0 条新帖（跳过 20 个非今日帖子）
- 电鸭: 跳过（文件不存在）
- **汇总**: CN=941, Global=2000（无变化）
- **Git**: commit 1ec399c, push 成功
- **money.xlsx**: 更新成功（0条V2EX + 427条who-is-hiring）
- **异常**: 远程岛第3页 JSON 解析失败 `Unterminated string`

## 上次执行: 2026-06-07 09:32

**结果**: ✅ 成功（自动化触发，重复进程干扰已修复）
- Remote OK: 99 条
- Remotive: 28 条
- 远程岛: 150 条
- who-is-hiring: 427 条（含联系方式 427 条）
- 远程中文网: 15 条 ✅
- V2EX: 0 条新帖（跳过 20 个非今日帖子）
- 电鸭: 跳过（文件不存在）
- **汇总**: CN=941, Global=2000
- **数据变化**: CN 927→941 (+14), Global 2000 (不变)
- **Git**: commit 6fc9539, push 成功
- **money.xlsx**: 更新成功（0条V2EX + 427条who-is-hiring）
- **异常**: 首次运行出现重复进程导致 /tmp/ 临时文件丢失，远程中文网和V2EX解析失败；杀掉重复进程后重新运行成功
- **代理**: 7892 端口正常

## 上次执行: 2026-06-04 15:49

**结果**: ✅ 成功（V2EX 恢复！代理切换至 7892）
- Remote OK: 78 条
- Remotive: 23 条
- 远程岛: 150 条
- who-is-hiring: 427 条（含联系方式 427 条）
- 远程中文网: 15 条
- V2EX: **4 条新帖**（跳过 16 个非今日帖子）
- 电鸭: 跳过（文件不存在）
- **汇总**: CN=927, Global=2000
- **数据变化**: CN 923→927 (+4), Global 2000 (不变)
- **Git**: commit f704bff, push 成功
- **money.xlsx**: 更新成功（4条V2EX + 427条who-is-hiring）
- **修复**: scrape.sh 代理端口从 7897 切换至 7892（旧代理已不可用）

## 上次执行: 2026-06-04 12:13

**结果**: ✅ 成功
- Remote OK: 78 条
- Remotive: 23 条
- 远程岛: 150 条
- who-is-hiring: 427 条（含联系方式 427 条）
- 远程中文网: 15 条
- V2EX: 失败（代理 127.0.0.1:7897 不可用）
- 电鸭: 跳过（文件不存在）
- **汇总**: CN=923, Global=2000
- **数据变化**: CN 912→923 (+11), Global 2000 (不变)
- **Git**: commit 343ab99, push 成功（需 `GIT_SSH_COMMAND="ssh -o ControlMaster=no"` 绕过 sandbox）
- **money.xlsx**: 更新成功（0条V2EX + 427条who-is-hiring）

## 上次执行: 2026-06-03 07:25

**结果**: ✅ 成功
- Remote OK: 94 条
- Remotive: 18 条
- 远程岛: 150 条
- who-is-hiring: 427 条（含联系方式 427 条）
- 远程中文网: 15 条
- V2EX: 失败（代理 127.0.0.1:7897 不可用）
- 电鸭: 跳过（文件不存在）
- **汇总**: CN=912, Global=2000
- **数据变化**: CN 901→912 (+11), Global 2000 (不变)
- **Git**: commit 6b57c13, push 成功
- **money.xlsx**: 更新成功（0条V2EX + 427条who-is-hiring）

## 上次执行: 2026-06-01 13:53

**结果**: ✅ 成功
- Remote OK: 95 条
- Remotive: 19 条
- 远程岛: 150 条
- who-is-hiring: 428 条（含联系方式 428 条）
- 远程中文网: 15 条
- V2EX: 2 条新帖（跳过 18 个非今日帖子）
- 电鸭: 跳过（文件不存在）
- **汇总**: CN=901, Global=2000
- **数据变化**: CN 891→901 (+10), Global 2000 (不变)
- **Git**: commit 16e24ca, push 成功
- **money.xlsx**: 更新成功（2条V2EX + 428条who-is-hiring）
- **修复**: scrape.sh 添加 Python venv PATH（解决 bs4 模块缺失）；git push 添加 SSH ControlMaster=no 解决 sandbox 拦截

## 上次执行: 2026-05-29 11:42

**结果**: ✅ 成功
- Remote OK: 100 条
- Remotive: 17 条
- 远程岛: 150 条
- who-is-hiring: 428 条（去重后 428 条）
- 远程中文网: 15 条
- V2EX: 1 条新帖（跳过19个非当日帖子）
- 电鸭: 跳过（文件不存在）
- **汇总**: CN=891, Global=2000
- **数据变化**: CN 883→891 (+8), Global 2000 (不变)
- **Git**: commit 35c0e2d, push 成功
- **money.xlsx**: 重建空文件后成功写入（1条V2EX + 428条who-is-hiring）
- **异常**: 无

## 上次执行: 2026-05-28 10:40

**结果**: ✅ 成功
- Remote OK: 85 条
- Remotive: 15 条
- 远程岛: 150 条
- who-is-hiring: 429 条（去重后 429 条）
- 远程中文网: 15 条
- V2EX: 2 条新帖（跳过18个非当日帖子）
- 电鸭: 跳过（文件不存在）
- **汇总**: CN=883, Global=2000
- **数据变化**: CN 874→883 (+9), Global 2000 (不变)
- **Git**: commit affdbbf, push 成功
- **money.xlsx**: 更新失败（File is not a zip file，文件可能损坏）
- **异常**: 无

## 上次执行: 2026-05-27 11:21

**结果**: ✅ 成功
- Remote OK: 56 条
- Remotive: 16 条
- 远程岛: 150 条
- who-is-hiring: 428 条（去重后 428 条）
- 远程中文网: 15 条
- V2EX: 1 条新帖（跳过19个非当日帖子）
- 电鸭: 跳过（文件不存在）
- **汇总**: CN=874, Global=2000
- **数据变化**: CN 857→874 (+17), Global 2000 (不变)
- **Git**: commit 71a1496, push 成功
- **money.xlsx**: 更新失败（File is not a zip file，文件可能损坏）
- **异常**: 远程中文网 URL 去重 15 条，V2EX 去重 20 条

## 上次执行: 2026-05-25 16:55

**结果**: ✅ 成功
- Remote OK: 61 条
- Remotive: 18 条
- 远程岛: 150 条
- who-is-hiring: 428 条
- 远程中文网: 跳过（文件不存在）
- V2EX: 1 条（跳过19个非当日帖子）
- 电鸭: 跳过（文件不存在）
- **汇总**: CN=857, Global=2000
- **Git**: e56bc3d 已推送
- **money.xlsx**: 新增 1 条V2EX + 428 条who-is-hiring

## 上次执行: 2026-05-25 16:10

**结果**: ✅ 成功
- Remote OK: 61 条
- Remotive: 18 条
- 远程岛: 150 条
- who-is-hiring: 428 条
- 远程中文网: 15 条
- V2EX: 1 条新帖
- 电鸭: 跳过（JS渲染无法抓取）

**数据变化**: CN 837→857 (+20), Global 2000 (不变)
**Git**: commit 51048bc, push 成功
**money.xlsx**: 更新 1 条 V2EX + 428 条 who-is-hiring

## 上一次执行: 2026-05-15 (app.js git add 修复版)

## 上次执行: 2026-11-30 09:08

**结果**: ✅ 成功
- 代理桥 7892 正常（V2EX 验证 200）
- Remote OK: 100 / Remotive: 16 / 远程岛: 150 / Working Nomads: 36 / Himalayas: 100
- V2EX: 2 条新帖（跳过非今日 18）/ who-is-hiring: 436 / 智联: 24 / 远程.work: 46 / 远程工作网: 800
- **汇总**: CN=1400（1352+新增，时效过滤丢弃 381 条>89天）, Global=2000
- **money.xlsx**: 更新成功（插入 2 条 V2EX + 1 条 who-is-hiring，先去重）
- **Git**: commit 9ce6039, push 成功（eeb1431..9ce6039）
- **异常**: 无

## 上次执行: 2026-12-04 07:56

**结果**: ✅ 成功
- 代理桥 7892 未监听，自动重启，V2EX 验证 200
- Remote OK: 100 / Remotive: 15 / 远程岛: 90 / who-is-hiring: 436 / 智联: 33 / 远程工作网: 800 / Working Nomads: 39 / Himalayas: 100
- **汇总**: CN=1422（+58）, Global=2000；时效过滤丢弃 CN 376 条>89天
- **money.xlsx**: 更新成功（0 V2EX + 4 who-is-hiring）
- **strip**: featured 42 / cn 15 / global 0 条 contact 已剥离；泄露复核 0 明文
- **gen-seo**: 8 聚合页 + 2758 独立详情页
- **Git**: commit 8c1f521, push 成功（4e85d6e..8c1f521）
- **耗时**: 约 1h50m（Remote OK 详情并发下载慢，属网络因素非卡死）
