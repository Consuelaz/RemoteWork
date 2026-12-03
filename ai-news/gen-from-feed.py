#!/usr/bin/env python3
"""
AI 资讯生成脚本 - 从 follow-builders 数据源实时读取
用法: python3 gen-from-feed.py [YYYY-MM-DD]
默认生成今天的资讯

每天10篇文章：
  - 8条 X 开发者动态（按点赞数排序，最多8位建造者）
  - 1段播客精华
  - 1篇技术博客

每篇含：中文摘要 + 英文原文 + 语言切换 + 语音朗读
"""

import json, os, re, sys, ssl
from datetime import datetime, timedelta
from urllib.request import urlopen, Request

OUTPUT_DIR = os.path.dirname(os.path.abspath(__file__))
FEED_DIR = os.path.expanduser('~/.workbuddy/skills/follow-builders')

# ============ 工具 ============
def esc(s):
    return str(s).replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('"', '&quot;')

def smart_truncate(text, max_len):
    if len(text) <= max_len:
        return text
    min_keep = int(max_len * 0.7)
    for i in range(max_len - 1, min_keep - 1, -1):
        if text[i] in '.!?。！？\n':
            return text[:i + 1].strip()
    for i in range(max_len, min(max_len + 300, len(text))):
        if text[i] in '.!?。！？\n':
            return text[:i + 1].strip()
    for i in range(max_len - 1, min_keep, -1):
        if text[i].isspace():
            return text[:i].strip()
    return text[:max_len].rsplit(' ', 1)[0] + '…'

def initials(name):
    parts = str(name).split()
    if len(parts) >= 2:
        return (parts[0][0] + parts[-1][0]).upper()
    return name[:2].upper()

def date_en(dt):
    DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
    MONS = ['January','February','March','April','May','June','July','August',
            'September','October','November','December']
    return f"{DAYS[dt.weekday()]}, {MONS[dt.month-1]} {dt.day}, {dt.year}"

# ============ 数据读取 ============
def sync_feeds():
    """从 GitHub 同步最新数据"""
    ctx = ssl.create_default_context()
    ctx.check_hostname = False
    ctx.verify_mode = ssl.CERT_NONE

    urls = {
        'feed-x.json': 'https://raw.githubusercontent.com/zarazhangrui/follow-builders/main/feed-x.json',
        'feed-podcasts.json': 'https://raw.githubusercontent.com/zarazhangrui/follow-builders/main/feed-podcasts.json',
        'feed-blogs.json': 'https://raw.githubusercontent.com/zarazhangrui/follow-builders/main/feed-blogs.json',
    }
    for fname, url in urls.items():
        try:
            req = Request(url, headers={'User-Agent': 'Mozilla/5.0'})
            with urlopen(req, timeout=15, context=ctx) as r:
                data = r.read().decode('utf-8')
                with open(os.path.join(FEED_DIR, fname), 'w') as f:
                    f.write(data)
                print(f'  ✅ {fname}')
        except Exception as e:
            print(f'  ⚠️ {fname}: {e}')

def load_feeds():
    """加载数据源"""
    feeds = {}
    for fname in ['feed-x.json', 'feed-podcasts.json', 'feed-blogs.json']:
        path = os.path.join(FEED_DIR, fname)
        if os.path.exists(path):
            with open(path, 'r') as f:
                feeds[fname] = json.load(f)
    return feeds

# ============ 文章生成 ============
def generate_articles(feeds):
    """从数据源生成文章列表"""
    articles = []
    num = 0

    # X 推文 - 按总点赞数排序建造者，取最多8位
    if 'feed-x.json' in feeds:
        x_data = feeds['feed-x.json']
        builders = x_data.get('x', [])

        # 计算每位建造者的总点赞
        for builder in builders:
            total_likes = sum(t.get('likes', 0) for t in builder.get('tweets', []))
            builder['_total_likes'] = total_likes

        # 按总点赞排序，取前8位
        builders.sort(key=lambda b: b.get('_total_likes', 0), reverse=True)
        builders = builders[:8]

        for builder in builders:
            tweets = sorted(builder.get('tweets', []), key=lambda t: t.get('likes', 0), reverse=True)[:3]
            for tweet in tweets:
                num += 1
                text = tweet.get('text', '')
                likes = tweet.get('likes', 0)
                retweets = tweet.get('retweets', 0)
                url = tweet.get('url', '')

                articles.append({
                    'num': num,
                    'avatar': initials(builder.get('name', 'XX')),
                    'author': builder.get('name', ''),
                    'handle': '@' + builder.get('handle', ''),
                    'bio': builder.get('bio', '').replace('\n', ' ')[:60],
                    'type': 'tweet',
                    'zh_title': smart_truncate(text, 50),
                    'en_title': smart_truncate(text, 80),
                    'zh_body': smart_truncate(text, 150),
                    'en_body': smart_truncate(text, 200),
                    'stats': f'<span>❤️ {likes}</span><span>🔁 {retweets}</span>',
                    'link_text': '原文 →',
                    'link_url': url,
                })
                if num >= 8:
                    break
            if num >= 8:
                break

    # 播客 - 取第一个
    if 'feed-podcasts.json' in feeds and num < 9:
        podcasts_data = feeds['feed-podcasts.json']
        podcasts = podcasts_data.get('podcasts', [])
        if podcasts:
            podcast = podcasts[0]
            num += 1
            title = podcast.get('title', '')
            summary = podcast.get('summary', '')[:500]

            articles.append({
                'num': num,
                'avatar': initials(podcast.get('source', 'XX')),
                'author': podcast.get('source', ''),
                'handle': podcast.get('source', ''),
                'bio': 'AI播客精华',
                'type': 'podcast',
                'zh_title': smart_truncate(title, 50),
                'en_title': smart_truncate(title, 80),
                'zh_body': smart_truncate(summary, 150),
                'en_body': smart_truncate(summary, 200),
                'stats': '<span>🎙️ 播客精华</span>',
                'link_text': '收听完整 →',
                'link_url': podcast.get('url', ''),
            })

    # 博客 - 取第一个
    if 'feed-blogs.json' in feeds and num < 10:
        blogs_data = feeds['feed-blogs.json']
        blogs = blogs_data.get('blogs', [])
        if blogs:
            blog = blogs[0]
            num += 1
            title = blog.get('title', '')
            content = blog.get('content', '')[:500]

            articles.append({
                'num': num,
                'avatar': initials(blog.get('source', 'XX')),
                'author': blog.get('source', ''),
                'handle': blog.get('source', ''),
                'bio': '技术博客',
                'type': 'blog',
                'zh_title': smart_truncate(title, 50),
                'en_title': smart_truncate(title, 80),
                'zh_body': smart_truncate(content, 150),
                'en_body': smart_truncate(content, 200),
                'stats': '<span>📝 博客</span>',
                'link_text': '阅读原文 →',
                'link_url': blog.get('url', ''),
            })

    return articles

# ============ HTML 模板（复用 gen-all.py 的精致样式）============
CSS = '''
        :root {
            --bg: #fafaf9; --text: #1c1917; --text-secondary: #78716c;
            --accent: #ea580c; --border: #e7e5e4; --tag-bg: #f5f5f4;
        }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Inter', -apple-system, sans-serif; background: var(--bg); color: var(--text); line-height: 1.7; font-size: 15px; }

        .controls {
            position: sticky; top: 0; z-index: 100;
            background: rgba(250,250,249,0.95); backdrop-filter: blur(10px);
            border-bottom: 1px solid var(--border);
            padding: 10px 40px; display: flex; justify-content: space-between;
            align-items: center; gap: 16px;
        }
        .lang-switch { display: flex; gap: 4px; }
        .lang-btn {
            padding: 5px 14px; border: 1px solid var(--border); background: white;
            cursor: pointer; font-size: 13px; border-radius: 16px;
            transition: all 0.2s; font-family: inherit;
        }
        .lang-btn.active { background: var(--text); color: white; border-color: var(--text); }
        .audio-controls { display: flex; gap: 8px; align-items: center; }
        .audio-btn {
            padding: 5px 14px; border: 1px solid var(--border); background: white;
            cursor: pointer; font-size: 13px; border-radius: 16px;
            display: flex; align-items: center; gap: 6px; font-family: inherit;
        }
        .audio-btn:hover { background: var(--tag-bg); }
        .audio-btn.playing { background: var(--accent); color: white; border-color: var(--accent); }
        .audio-btn svg { width: 13px; height: 13px; }
        .voice-select {
            padding: 5px 10px; border: 1px solid var(--border);
            border-radius: 12px; font-size: 12px; background: white;
            cursor: pointer; font-family: inherit;
        }
        .speed-control {
            display: flex; align-items: center; gap: 6px;
            font-size: 12px; color: var(--text-secondary);
        }
        .speed-control label { white-space: nowrap; }
        .speed-slider {
            -webkit-appearance: none; appearance: none;
            width: 72px; height: 4px;
            border-radius: 2px; background: var(--border);
            outline: none; cursor: pointer;
        }
        .speed-slider::-webkit-slider-thumb {
            -webkit-appearance: none; appearance: none;
            width: 14px; height: 14px;
            border-radius: 50%; background: var(--accent);
            cursor: pointer; border: 2px solid white;
            box-shadow: 0 1px 3px rgba(0,0,0,0.2);
        }
        .speed-slider::-moz-range-thumb {
            width: 14px; height: 14px;
            border-radius: 50%; background: var(--accent);
            cursor: pointer; border: 2px solid white;
            box-shadow: 0 1px 3px rgba(0,0,0,0.2);
        }
        .speed-val { min-width: 28px; text-align: center; font-variant-numeric: tabular-nums; }
        .hero { padding: 36px 40px 28px; max-width: 760px; margin: 0 auto; border-bottom: 1px solid var(--border); }
        .date { font-size: 12px; letter-spacing: 1px; text-transform: uppercase; color: var(--accent); margin-bottom: 10px; }
        .hero h1 { font-family: 'Noto Serif SC', serif; font-size: 1.8rem; font-weight: 600; margin-bottom: 10px; }
        .hero-sub { font-size: 14px; color: var(--text-secondary); margin-bottom: 14px; }
        .stats { font-size: 12px; color: var(--text-secondary); }
        .articles { max-width: 760px; margin: 0 auto; padding: 0 40px 80px; }
        .article { padding: 30px 0; border-bottom: 1px solid var(--border); }
        .article:last-child { border-bottom: none; }
        .article-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 14px; }
        .article-left { display: flex; align-items: center; gap: 12px; }
        .article-number { font-size: 22px; font-weight: 700; color: var(--border); line-height: 1; min-width: 32px; }
        .author-row { display: flex; align-items: center; gap: 10px; }
        .author-avatar {
            width: 34px; height: 34px; border-radius: 50%;
            background: linear-gradient(135deg, #1c1917 0%, #57534e 100%);
            display: flex; align-items: center; justify-content: center;
            color: white; font-weight: 700; font-size: 11px; flex-shrink: 0;
        }
        .author-info { display: flex; flex-direction: column; }
        .author-name { font-weight: 600; font-size: 13px; }
        .author-handle { color: var(--accent); font-size: 12px; }
        .author-bio { color: var(--text-secondary); font-size: 12px; max-width: 300px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .article-actions { display: flex; gap: 6px; }
        .action-btn {
            padding: 5px 12px; border: 1px solid var(--border); background: white;
            cursor: pointer; font-size: 12px; border-radius: 12px;
            display: flex; align-items: center; gap: 4px; font-family: inherit; transition: all 0.2s;
        }
        .action-btn:hover { background: var(--tag-bg); }
        .action-btn.playing { background: var(--accent); color: white; border-color: var(--accent); }
        .action-btn svg { width: 11px; height: 11px; }
        .article-title {
            font-family: 'Noto Serif SC', serif; font-size: 1.05rem; font-weight: 600;
            line-height: 1.4; margin-bottom: 10px; margin-left: 46px;
        }
        .article-title.en { font-family: 'Inter', sans-serif; font-weight: 500; color: var(--text-secondary); font-size: 0.95rem; }
        .article-body { margin-left: 46px; }
        .article-content { font-size: 14px; line-height: 1.85; color: var(--text); margin-bottom: 8px; }
        .article-content.en { color: var(--text-secondary); }
        .article-footer { display: flex; justify-content: space-between; align-items: center; margin-top: 12px; margin-left: 46px; }
        .article-stats { display: flex; gap: 12px; font-size: 12px; color: var(--text-secondary); }
        .article-link { color: var(--accent); font-size: 13px; font-weight: 500; text-decoration: none; }
        .article-link:hover { text-decoration: underline; }
        .archive-section { max-width: 760px; margin: 0 auto; padding: 32px 40px; border-top: 1px solid var(--border); }
        .archive-section h3 { font-size: 12px; color: var(--text-secondary); margin-bottom: 14px; letter-spacing: .5px; text-transform: uppercase; }
        .archive-list { display: flex; flex-wrap: wrap; gap: 8px; }
        .archive-item { padding: 6px 14px; background: var(--tag-bg); border-radius: 8px; color: var(--text-secondary); text-decoration: none; font-size: 13px; transition: all .15s; }
        .archive-item:hover { background: var(--accent); color: white; }
        .archive-item.today { background: var(--accent); color: white; }
        footer { text-align: center; padding: 32px 40px; color: var(--text-secondary); font-size: 12px; border-top: 1px solid var(--border); }
        footer a { color: var(--text-secondary); text-decoration: none; }
        footer a:hover { color: var(--accent); }
        .back-home { display: inline-flex; align-items: center; gap: 6px; padding: 7px 16px; background: white; border-radius: 24px; color: #666; text-decoration: none; font-size: 13px; font-weight: 500; border: 1.5px solid #e5e5e5; box-shadow: 0 1px 3px rgba(0,0,0,0.06); transition: all .2s ease; }
        .back-home:hover { background: var(--accent); color: white; border-color: var(--accent); box-shadow: 0 3px 12px rgba(255,107,53,0.3); transform: translateY(-1px); }
        @media (max-width: 768px) {
            .controls { padding: 10px 20px; }
            .hero, .archive-section { padding: 28px 20px 20px; }
            .hero h1 { font-size: 1.4rem; }
            .articles { padding: 0 20px 60px; }
            .article-title, .article-body, .article-footer { margin-left: 0; }
        }
'''

JS_TEMPLATE = '''
    <script>
        var LANG = 'zh';
        var voices = [];
        var isPlaying = false;
        var currentUtterance = null;
        var selectedVoice = null;
        var speechRate = 0.9;  // 默认语速 0.9

        // 高质量语音关键词（自然/人声优先）
        var HQ_KEYWORDS = [
            'google', 'microsoft', 'samantha', 'daniel', 'enhanced',
            'natural', 'premium', 'hd', 'high quality', 'australian',
            'british', 'zira', 'david', 'moira', 'karen', 'tessa',
            'veena', 'victoria', 'susan', 'ralph', 'lisa', 'markus',
            'francesca', 'anna', 'hans', 'renee', 'tian-tian'
        ];

        // 判断是否为高质量语音
        function isHQVoice(v) {
            if (v.localService) return true;
            var n = v.name.toLowerCase();
            for (var i = 0; i < HQ_KEYWORDS.length; i++) {
                if (n.indexOf(HQ_KEYWORDS[i]) !== -1) return true;
            }
            return false;
        }

        // 获取符合当前语言的最高质量语音
        function getBestVoice(lang) {
            var langPrefix = lang === 'zh' ? 'zh' : 'en';
            var langVoices = voices.filter(function(v) {
                return v.lang.startsWith(langPrefix);
            });
            if (!langVoices.length) return null;
            // 优先本地高质量，其次任何高质量
            for (var i = 0; i < langVoices.length; i++) {
                var v = langVoices[i];
                if (v.localService) return v;
            }
            for (var i = 0; i < langVoices.length; i++) {
                if (isHQVoice(langVoices[i])) return langVoices[i];
            }
            return langVoices[0];
        }

        function loadVoices() {
            voices = speechSynthesis.getVoices();
            if (!voices.length) return;
            var select = document.getElementById('voiceSelect');
            select.innerHTML = '<option value="">智能选择</option>';
            var zhGroup = document.createElement('optgroup');
            zhGroup.label = '中文';
            var enGroup = document.createElement('optgroup');
            enGroup.label = 'English';
            voices.forEach(function(v) {
                var opt = document.createElement('option');
                opt.value = v.name;
                var flags = [];
                if (v.localService) flags.push('★');
                if (isHQVoice(v)) flags.push('✨');
                var label = v.name + (flags.length ? ' ' + flags.join('') : '');
                opt.textContent = label;
                if (v.lang.startsWith('zh')) zhGroup.appendChild(opt);
                else if (v.lang.startsWith('en')) enGroup.appendChild(opt);
            });
            if (zhGroup.children.length) select.appendChild(zhGroup);
            if (enGroup.children.length) select.appendChild(enGroup);
            // 自动选中最佳语音
            var best = getBestVoice(LANG);
            if (best) {
                select.value = best.name;
                selectedVoice = best;
            }
        }

        document.getElementById('voiceSelect').addEventListener('change', function(e) {
            selectedVoice = voices.find(function(v) { return v.name === e.target.value; }) || null;
        });

        // 语速滑动条
        document.getElementById('speedSlider').addEventListener('input', function(e) {
            speechRate = parseFloat(e.target.value);
            document.getElementById('speedVal').textContent = speechRate.toFixed(1);
            try { localStorage.setItem('ai-news-rate', speechRate); } catch(ex) {}
        });

        var LABELS = {
            'zh': { 'title': 'AI Builders 每日精选', 'subtitle': '每日精选 AI 领域最有价值的深度内容', 'stats': 'TOTAL_PLACEHOLDER', 'playBtn': '朗读', 'stopBtn': '停止', 'playAll': '全文朗读', 'stopAll': '停止' },
            'en': { 'title': 'AI Builders Daily Digest', 'subtitle': 'Daily curated deep content from AI builders', 'stats': 'TOTAL_PLACEHOLDER_EN', 'playBtn': 'Read', 'stopBtn': 'Stop', 'playAll': 'Read All', 'stopAll': 'Stop' }
        };

        function setLang(lang) {
            LANG = lang;
            var ls = LABELS[lang];
            document.getElementById('btn-zh').className = 'lang-btn' + (lang === 'zh' ? ' active' : '');
            document.getElementById('btn-en').className = 'lang-btn' + (lang === 'en' ? ' active' : '');
            document.getElementById('title-zh').textContent = ls.title;
            document.getElementById('subtitle-zh').textContent = ls.subtitle;
            document.getElementById('stats-zh').textContent = ls.stats;
            document.getElementById('playAllLabel').textContent = isPlaying ? ls.stopAll : ls.playAll;
            document.querySelectorAll('.action-btn').forEach(function(btn) {
                var playing = btn.classList.contains('playing');
                btn.querySelector('.btn-text').textContent = playing ? ls.stopBtn : ls.playBtn;
            });
            document.querySelectorAll('[data-lang]').forEach(function(el) {
                el.style.display = el.dataset.lang === lang ? 'block' : 'none';
            });
            try { localStorage.setItem('ai-news-lang', lang); } catch(e) {}
        }

        function getTextForArticle(num, lang) {
            var arts = document.querySelectorAll('.article');
            if (!arts[num - 1]) return '';
            var art = arts[num - 1];
            var parts = [];
            art.querySelectorAll('[data-lang="' + lang + '"]').forEach(function(el) {
                if (el.tagName === 'H2' || el.tagName === 'P') parts.push(el.textContent);
            });
            return parts.join('。');
        }

        function playArticle(num, btn) {
            var text = getTextForArticle(num, LANG);
            if (!text) return;
            if (isPlaying && currentUtterance) {
                speechSynthesis.cancel();
                isPlaying = false; currentUtterance = null;
                document.querySelectorAll('.action-btn, .audio-btn').forEach(function(b) { b.classList.remove('playing'); });
                var ls = LABELS[LANG];
                document.getElementById('playAllLabel').textContent = ls.playAll;
                document.querySelectorAll('.action-btn .btn-text').forEach(function(t) { t.textContent = ls.playBtn; });
                return;
            }
            var ls = LABELS[LANG];
            var u = new SpeechSynthesisUtterance(text.replace(/\\s+/g, ' '));
            u.lang = LANG === 'zh' ? 'zh-CN' : 'en-US';
            u.rate = speechRate; u.pitch = 1.1;  // 语速0.9，音调1.1更自然
            var voice = selectedVoice || getBestVoice(LANG);
            if (voice) u.voice = voice;
            u.onstart = function() { isPlaying = true; currentUtterance = u; btn.classList.add('playing'); btn.querySelector('.btn-text').textContent = ls.stopBtn; };
            u.onend = u.onerror = function() { isPlaying = false; currentUtterance = null; btn.classList.remove('playing'); btn.querySelector('.btn-text').textContent = ls.playBtn; };
            speechSynthesis.cancel();
            speechSynthesis.speak(u);
        }

        function playAll() {
            var btn = document.getElementById('playAllBtn');
            var label = document.getElementById('playAllLabel');
            var ls = LABELS[LANG];
            if (isPlaying) {
                speechSynthesis.cancel();
                isPlaying = false; currentUtterance = null;
                btn.classList.remove('playing'); label.textContent = ls.playAll;
                document.querySelectorAll('.action-btn').forEach(function(b) { b.classList.remove('playing'); b.querySelector('.btn-text').textContent = ls.playBtn; });
                return;
            }
            var texts = [];
            document.querySelectorAll('.article').forEach(function(art) {
                var parts = [];
                art.querySelectorAll('[data-lang="' + LANG + '"]').forEach(function(el) {
                    if (el.tagName === 'H2' || el.tagName === 'P') parts.push(el.textContent);
                });
                if (parts.length) texts.push(parts.join('。'));
            });
            var fullText = texts.join('。');
            var u = new SpeechSynthesisUtterance(fullText.replace(/\\s+/g, ' '));
            u.lang = LANG === 'zh' ? 'zh-CN' : 'en-US';
            u.rate = speechRate; u.pitch = 1.1;
            var voice = selectedVoice || getBestVoice(LANG);
            if (voice) u.voice = voice;
            u.onstart = function() { isPlaying = true; currentUtterance = u; btn.classList.add('playing'); label.textContent = ls.stopAll; };
            u.onend = u.onerror = function() { isPlaying = false; currentUtterance = null; btn.classList.remove('playing'); label.textContent = ls.playAll; };
            speechSynthesis.cancel();
            speechSynthesis.speak(u);
        }

        speechSynthesis.onvoiceschanged = loadVoices;
        loadVoices();
        try {
            var saved = localStorage.getItem('ai-news-lang');
            if (saved) setLang(saved);
            var savedRate = parseFloat(localStorage.getItem('ai-news-rate'));
            if (savedRate && savedRate >= 0.5 && savedRate <= 1.5) {
                speechRate = savedRate;
                document.getElementById('speedSlider').value = speechRate;
                document.getElementById('speedVal').textContent = speechRate.toFixed(1);
            }
        } catch(e) {}
    </script>
'''

def build_article(a):
    """生成单篇文章 HTML"""
    num_str = f"{a['num']:02d}"
    if a.get('zh_title'):
        title_html = (
            f'            <h2 class="article-title" data-lang="zh">{esc(a["zh_title"])}</h2>\n'
            f'            <h2 class="article-title en" data-lang="en" style="display:none">{esc(a["en_title"])}</h2>'
        )
    else:
        title_html = f'            <h2 class="article-title">{esc(a["en_title"])}</h2>'

    if a.get('zh_body'):
        body_html = (
            f'                <p class="article-content" data-lang="zh">{esc(a["zh_body"])}</p>\n'
            f'                <p class="article-content en" data-lang="en" style="display:none">{esc(a["en_body"])}</p>'
        )
    else:
        body_html = f'                <p class="article-content en">{esc(a["en_body"])}</p>'

    return f'''
        <!-- {num_str} -->
        <article class="article">
            <div class="article-header">
                <div class="article-left">
                    <span class="article-number">{num_str}</span>
                    <div class="author-row">
                        <div class="author-avatar">{a['avatar']}</div>
                        <div class="author-info">
                            <span class="author-name">{esc(a['author'])}</span>
                            <span class="author-handle">{esc(a['handle'])}</span>
                            <span class="author-bio">{esc(a['bio'])}</span>
                        </div>
                    </div>
                </div>
                <div class="article-actions">
                    <button class="action-btn play-btn" onclick="playArticle({a['num']}, this)">
                        <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                        <span class="btn-text">朗读</span>
                    </button>
                </div>
            </div>
            {title_html}
            <div class="article-body">
{body_html}
            </div>
            <div class="article-footer">
                <div class="article-stats">{a['stats']}</div>
                <a href="{esc(a['link_url'])}" class="article-link" target="_blank">{esc(a['link_text'])}</a>
            </div>
        </article>'''

def generate_html(date_str, articles, archive_dates):
    """生成 HTML 页面"""
    dt = datetime.strptime(date_str, '%Y-%m-%d')
    total = len(articles)
    day_label_en = date_en(dt)

    # 历史存档
    archive_items = ''
    for dk in archive_dates:
        ky, kmo, kd = dk.split('-')
        m_cn = int(kmo)
        d_cn2 = int(kd)
        cls = 'archive-item today' if dk == date_str else 'archive-item'
        archive_items += f'<a href="{dk}.html" class="{cls}">{ky}年{m_cn}月{d_cn2}日</a>\n'

    archive_html = f'''
        <div class="archive-section">
            <h3>📅 历史存档</h3>
            <div class="archive-list">
{archive_items}            </div>
        </div>'''

    articles_html = '\n'.join(build_article(a) for a in articles)

    js = JS_TEMPLATE.replace('TOTAL_PLACEHOLDER', f'📝 {total} 篇精选')
    js = js.replace('TOTAL_PLACEHOLDER_EN', f'📝 {total} Articles')

    # SEO / GEO meta（普通字符串拼接，避免 f-string 花括号冲突）
    import json
    _desc = f'AI Builders {date_str} 每日资讯精选：{total} 篇来自 X/Twitter、YouTube 播客与技术博客的 AI 行业动态摘要，追踪 AI Builders 最新观点与产品进展。'
    _page_url = 'https://remotework.asia/ai-news/' + date_str + '.html'
    _ld = {
        '@context': 'https://schema.org',
        '@graph': [
            {'@type': 'WebPage', 'name': f'AI Builders · {date_str}',
             'description': _desc, 'url': _page_url, 'inLanguage': 'zh-CN',
             'datePublished': date_str,
             'isPartOf': {'@type': 'WebSite', 'name': 'Junes远程', 'url': 'https://remotework.asia/'}},
            {'@type': 'ItemList', 'name': f'AI Builders {date_str}',
             'numberOfItems': total,
             'itemListElement': [
                 {'@type': 'ListItem', 'position': i + 1,
                  'name': str(a.get('title', ''))[:120]}
                 for i, a in enumerate(articles)
             ]},
        ],
    }
    _ld_json = json.dumps(_ld, ensure_ascii=False).replace('<', '\\u003c')
    seo_meta = (
        f'    <meta name="description" content="{_desc}">\n'
        f'    <meta property="og:title" content="AI Builders · {date_str} | Junes远程">\n'
        f'    <meta property="og:description" content="{_desc}">\n'
        f'    <meta property="og:type" content="article">\n'
        f'    <meta property="og:url" content="{_page_url}">\n'
        f'    <link rel="canonical" href="{_page_url}">\n'
        f'    <script type="application/ld+json">{_ld_json}</script>\n'
    )

    return f'''<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>AI Builders · {date_str}</title>
{seo_meta}
    <link rel="icon" type="image/svg+xml" href="../favicon.svg">
    <link href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;600&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
    <style>{CSS}</style>
</head>
<body>

    <div class="controls">
        <a href="../index.html" class="back-home">首页</a>
        <div class="lang-switch">
            <button class="lang-btn active" id="btn-zh" onclick="setLang('zh')">中文</button>
            <button class="lang-btn" id="btn-en" onclick="setLang('en')">EN</button>
        </div>
        <div class="audio-controls">
            <select class="voice-select" id="voiceSelect" title="选择语音"><option value="">智能选择</option></select>
            <div class="speed-control">
                <label>语速</label>
                <input type="range" class="speed-slider" id="speedSlider" min="0.5" max="1.5" step="0.05" value="0.9">
                <span class="speed-val" id="speedVal">0.9</span>
            </div>
            <button class="audio-btn" id="playAllBtn" onclick="playAll()">
                <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                <span id="playAllLabel">全文朗读</span>
            </button>
        </div>
    </div>

    <header class="hero">
        <p class="date">{day_label_en}</p>
        <h1 id="title-zh">AI Builders 每日精选</h1>
        <p class="hero-sub" id="subtitle-zh">每日精选 AI 领域最有价值的深度内容</p>
        <p class="stats" id="stats-zh">📝 {total} 篇精选</p>
    </header>

    <main class="articles">
{articles_html}
    </main>

    {archive_html}

    <footer>
        <p>Data by <a href="https://github.com/zarazhangrui/follow-builders" target="_blank">Follow Builders</a> · <a href="../index.html">Junes远程</a></p>
    </footer>

{js}
</body>
</html>'''

def get_existing_dates():
    """扫描已存在的历史存档文件"""
    existing = []
    if os.path.exists(OUTPUT_DIR):
        for f in os.listdir(OUTPUT_DIR):
            if re.match(r'^\d{4}-\d{2}-\d{2}\.html$', f):
                existing.append(f.replace('.html', ''))
    return sorted(existing, reverse=True)

# ============ 主程序 ============
def main():
    # 确定日期
    if len(sys.argv) > 1:
        date_str = sys.argv[1]
    else:
        date_str = datetime.now().strftime('%Y-%m-%d')

    print(f'📅 生成 AI 资讯: {date_str}')
    print('📥 同步数据源...')
    sync_feeds()

    print('📖 加载数据...')
    feeds = load_feeds()

    print('✨ 生成文章...')
    articles = generate_articles(feeds)
    print(f'   生成 {len(articles)} 篇文章')

    # 获取历史存档
    archive_dates = get_existing_dates()
    if date_str not in archive_dates:
        archive_dates.insert(0, date_str)
    archive_dates = sorted(archive_dates, reverse=True)[:10]

    # 生成 HTML
    html = generate_html(date_str, articles, archive_dates)
    path = os.path.join(OUTPUT_DIR, f'{date_str}.html')
    with open(path, 'w', encoding='utf-8') as f:
        f.write(html)
    print(f'  ✅ {date_str}.html ({len(articles)}篇)')

    # index.html = 最新一天
    latest = date_str
    html = generate_html(latest, articles, archive_dates)
    index_path = os.path.join(OUTPUT_DIR, 'index.html')
    with open(index_path, 'w', encoding='utf-8') as f:
        f.write(html)
    print(f'  ✅ index.html (= {latest}.html)')
    print(f'\n🎉 完成！共 {len(articles)} 篇文章')

if __name__ == '__main__':
    main()
