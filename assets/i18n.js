/* ============================================================
 * assets/i18n.js
 * 霍格沃兹公开课 · 全站中英切换
 * URL 用 ?lang=zh-cn 与 ?lang=en 明确标识语言，站内链接自动携带
 * ============================================================ */
(function () {
  const KEY = 'hogwarts-lang';
  const norm = (v) => (v === 'en' ? 'en' : (v === 'zh-cn' || v === 'zh' ? 'zh-cn' : null));

  let lang = 'zh-cn';
  try {
    const saved = norm(localStorage.getItem(KEY));
    if (saved) lang = saved;
  } catch (_) {}
  /* URL 参数优先，便于直接打开或分享指定语言版本 */
  const fromUrl = norm(new URLSearchParams(location.search).get('lang'));
  if (fromUrl) {
    lang = fromUrl;
    try { localStorage.setItem(KEY, lang); } catch (_) {}
  }
  /* 若 URL 未带语言参数，补上以体现当前语言 */
  if (!norm(new URLSearchParams(location.search).get('lang'))) {
    try {
      const u = new URL(location.href);
      u.searchParams.set('lang', lang);
      history.replaceState(null, '', u.toString());
    } catch (_) {}
  }

  const DICT = {
    /* 页面标题 */
    'title.home':    ['霍格沃兹 · 公开课', 'Hogwarts · Open Courses'],
    'title.courses': ['全部课程 · 霍格沃兹公开课', 'All Courses · Hogwarts Open Courses'],
    'title.darkArts':    ['黑魔法防御术 · 霍格沃兹公开课', 'Defence Against the Dark Arts · Hogwarts Open Courses'],
    'title.lesson':  ['课程内容 · 霍格沃兹公开课', 'Lecture · Hogwarts Open Courses'],

    /* 通用 */
    'nav.label':     ['页面导航', 'Page navigation'],
    'crumb.label':   ['面包屑', 'Breadcrumb'],
    'pager.label':   ['上一讲 / 下一讲', 'Previous / Next lecture'],
    'home':          ['首页', 'Index'],
    'courses':       ['全部课程', 'Courses'],
    'darkArts':          ['黑魔法防御术', 'Defence Against the Dark Arts'],
    'hogwarts':      ['霍格沃兹', 'Hogwarts'],
    'contents':      ['Contents', 'Contents'],
    'begin':         ['Begin here', 'Begin here'],
    'colophon':      ['Colophon', 'Colophon'],
    'curriculum':    ['Curriculum', 'Curriculum'],
    'selectCourse':  ['Select a course', 'Select a course'],
    'lectures':      ['Lectures', 'Lectures'],
    'selectLecture': ['Select a lecture', 'Select a lecture'],
    'soon':          ['Soon', 'Soon'],
    'comingSoon':    ['Coming soon', 'Coming soon'],
    'enterCourse':   ['进入课程 →', 'Enter course →'],
    'enterLecture':  ['进入这一讲 →', 'Enter this lecture →'],
    'browseAll':     ['浏览全部课程 →', 'Browse all courses →'],
    'loading':       ['加载中…', 'Loading…'],

    /* 首页 */
    'home.lede': ['A school of thought, open to all who wish to learn.<br>几门课，几位老师，一条通往理解世界的路。',
                  'A school of thought, open to all who wish to learn.<br>A few courses, a few teachers, one path toward understanding the world.'],
    'home.colophon': [
      '这里是一间公开的课堂。课程按学科编排，讲义随讲次展开；<br>点开任意一门，便从第一讲读起。内容持续修订，不设期限。',
      'This is an open classroom. Courses are arranged by discipline, with notes unfolding lecture by lecture;<br>open any subject and begin with the first lecture. The text is revised without end.'
    ],

    /* 课程列表页 */
    'courses.lede': [
      'A few subjects, a few voices.<br>共 <span id="count">&mdash;</span> 门课程，点开一门，从第一讲读起。',
      'A few subjects, a few voices.<br><span id="count">&mdash;</span> courses in all. Open one and begin with the first lecture.'
    ],
    'courses.empty': ['暂无课程，请在 <code>subject/index.js</code> 中添加。',
                      'No courses yet. Add them in <code>subject/index.js</code>.'],

    /* 课时列表页 */
    'darkArts.lede': [
      'Defence Against the Dark Arts &middot; 阿特拉斯 教授<br>共 <span id="count">&mdash;</span> 讲。点开一讲，读一段讲义。',
      'Prof. Atlas<br><span id="count">&mdash;</span> lectures. Open one to read its notes.'
    ],
    'darkArts.empty': ['暂无课时，请在 <code>defence-against-the-dark-arts/index.js</code> 中添加。',
                   'No lectures yet. Add them in <code>subject/defence-against-the-dark-arts/index.js</code>.'],
    'lecture.no': ['第 ', 'Lecture '],
    'lecture.label': ['Lecture ', 'Lecture '],

    /* 详情页 */
    'video.fallback': ['播放器无法加载？', 'Can\'t load the player?'],
    'video.open':     ['在新窗口打开 →', 'Open in a new tab →'],
    'text.empty':     ['（本讲暂无文字讲义）', '(No written notes for this lecture yet.)'],
    'prev':           ['← 上一讲', '← Previous'],
    'next':           ['下一讲 →', 'Next →'],
    'err.load':       ['内容加载失败：', 'Failed to load content: '],
    'err.check':      ['请检查 <code>defence-against-the-dark-arts/index.js</code> 中的 <code>textPath</code> 路径是否正确。',
                       'Check that the <code>textPath</code> in <code>subject/defence-against-the-dark-arts/index.js</code> is correct.']
  };

  const idx = () => (lang === 'en' ? 1 : 0);
  const t = (key) => (DICT[key] ? DICT[key][idx()] : key);
  const pick = (zh, en) => (lang === 'en' ? en : zh);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* 手风琴：一次只展开一项 */
  function bindAccordion(root) {
    const entries = Array.from(root.querySelectorAll('.entry'));
    entries.forEach((entry) => {
      const trigger = entry.querySelector('.entry-trigger');
      trigger.addEventListener('click', () => {
        const wasOpen = entry.classList.contains('is-open');
        entries.forEach((other) => {
          other.classList.remove('is-open');
          other.querySelector('.entry-trigger').setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          entry.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* 替换静态文案 */
  function applyStatic() {
    document.documentElement.lang = (lang === 'en' ? 'en' : 'zh-CN');
    document.querySelectorAll('[data-i18n], [data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n') || el.getAttribute('data-i18n-html');
      if (!(key in DICT)) return;
      const val = DICT[key][idx()];
      if (el.hasAttribute('data-i18n-html')) el.innerHTML = val;
      else el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      if (key in DICT) document.title = DICT[key][idx()];
    });
    /* 仅改 aria-label，不动容器内的子元素 */
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (key in DICT) el.setAttribute('aria-label', DICT[key][idx()]);
    });
  }

  /* 注入语言切换控件到顶栏 */
  function injectSwitch() {
    const top = document.querySelector('.topline');
    if (!top) return;
    const box = document.createElement('div');
    box.className = 'lang-switch';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', lang === 'en' ? 'Language' : '语言');
    box.innerHTML =
      '<button type="button" class="lang-opt' + (lang === 'zh-cn' ? ' is-active' : '') +
      '" data-set-lang="zh-cn" aria-pressed="' + (lang === 'zh-cn') + '">中</button>' +
      '<span class="lang-sep">/</span>' +
      '<button type="button" class="lang-opt' + (lang === 'en' ? ' is-active' : '') +
      '" data-set-lang="en" aria-pressed="' + (lang === 'en') + '">EN</button>';
    top.appendChild(box);
    box.querySelectorAll('[data-set-lang]').forEach((b) => {
      b.addEventListener('click', () => {
        const next = norm(b.getAttribute('data-set-lang'));
        if (!next || next === lang) return;
        try { localStorage.setItem(KEY, next); } catch (_) {}
        try {
          const u = new URL(location.href);
          u.searchParams.set('lang', next);
          location.href = u.toString();
        } catch (_) {
          location.reload();
        }
      });
    });
  }

  /* 站内链接自动携带当前语言参数，保证一路浏览 URL 始终体现语言 */
  function decorateLinks() {
    document.querySelectorAll('a[href]').forEach((a) => {
      const href = a.getAttribute('href') || '';
      if (!href || href.startsWith('#') || a.target === '_blank') return;
      if (/^(https?:|mailto:|javascript:|tel:)/i.test(href)) return;
      const hashIdx = href.indexOf('#');
      const hash = hashIdx >= 0 ? href.slice(hashIdx) : '';
      const path = hashIdx >= 0 ? href.slice(0, hashIdx) : href;
      const qIdx = path.indexOf('?');
      const base = qIdx >= 0 ? path.slice(0, qIdx) : path;
      const params = qIdx >= 0
        ? path.slice(qIdx + 1).split('&').filter((p) => p && !p.startsWith('lang='))
        : [];
      params.push('lang=' + lang);
      a.setAttribute('href', base + '?' + params.join('&') + hash);
    });
  }

  window.HOGWARTS_I18N = { get lang() { return lang; }, t, pick, esc, bindAccordion, decorateLinks, DICT };
  applyStatic();
  injectSwitch();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', decorateLinks);
  } else {
    decorateLinks();
  }
})();
