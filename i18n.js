// NEON GAMES 共通：言語の決め方と保存（トップ・タワマン★クライムなどが読む）
(() => {
  const LANGS = ['ja', 'en', 'ko', 'tw', 'zh'];
  const NAME = { ja: '日本語', en: 'English', ko: '한국어', tw: '繁體中文', zh: '简体中文' };
  const HTML = { ja: 'ja', en: 'en', ko: 'ko', tw: 'zh-TW', zh: 'zh-CN' };
  const detect = () => {
    const n = (navigator.language || 'ja').toLowerCase();
    if (n.startsWith('ja')) return 'ja';
    if (n.startsWith('ko')) return 'ko';
    if (n.startsWith('zh')) return /tw|hk|mo|hant/.test(n) ? 'tw' : 'zh';
    return 'en';
  };
  let lang;
  try {
    const h = location.hash.slice(1);
    lang = LANGS.includes(h) ? h : (localStorage.getItem('neon_lang') || localStorage.getItem('parfait_lang'));
  } catch (_) { }
  if (!LANGS.includes(lang)) lang = detect();
  window.NEON_I18N = {
    LANGS, NAME, lang, htmlLang: HTML[lang],
    set(l) { try { localStorage.setItem('neon_lang', l); localStorage.setItem('parfait_lang', l); } catch (_) { } },
    fill(sel) {
      for (const l of LANGS) { const o = document.createElement('option'); o.value = l; o.textContent = NAME[l]; sel.append(o); }
      sel.value = lang;
    },
  };
})();
