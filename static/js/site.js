/* global jsyaml, marked */

const CONTENT_DIR = 'contents/';
const I18N_FILE = 'i18n.yml';
const SECTION_IDS = ['about', 'work', 'projects', 'contact'];

function qs(sel) { return document.querySelector(sel); }

function setText(id, value) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = value ?? '';
}

function setHTML(id, value) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = value ?? '';
}

function smoothScrollTo(hash) {
  const id = (hash || '').replace('#', '');
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function getLang() {
  const param = new URLSearchParams(window.location.search).get('lang');
  if (param === 'zh' || param === 'en') return param;
  try {
    const stored = localStorage.getItem('ys_lang');
    if (stored === 'zh' || stored === 'en') return stored;
  } catch (_) {}
  if (typeof navigator !== 'undefined' && navigator.language && navigator.language.toLowerCase().startsWith('zh')) return 'zh';
  return 'en';
}

function applyTheme(theme) {
  const t = theme === 'light' ? 'light' : 'dark';
  document.body.dataset.theme = t;
  try { localStorage.setItem('ys_theme', t); } catch (_) {}
  const i18n = window.__i18n;
  const lang = window.__lang || 'zh';
  const label = qs('#theme-label');
  if (label && i18n && i18n[lang]) label.textContent = t === 'light' ? i18n[lang].theme_light : i18n[lang].theme_dark;
  else if (label) label.textContent = t === 'light' ? '浅色' : '深色';
}

function initTheme() {
  let stored = null;
  try { stored = localStorage.getItem('ys_theme'); } catch (_) {}
  if (stored === 'light' || stored === 'dark') return applyTheme(stored);
  const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  applyTheme(prefersLight ? 'light' : 'dark');
}

function applyI18n(i18n, lang) {
  if (!i18n || !i18n[lang]) return;
  const t = i18n[lang];
  setText('nav-about', t.nav_about);
  setText('nav-work', t.nav_work);
  setText('nav-projects', t.nav_projects);
  setText('section-title-about', t.section_about);
  setText('section-title-work', t.section_work);
  setText('section-title-projects', t.section_projects);
  setText('section-title-contact', t.section_contact);
  setText('footer-left', t.footer ?? '');
  const theme = document.body.dataset.theme === 'light' ? 'light' : 'dark';
  if (qs('#theme-label')) setText('theme-label', theme === 'light' ? t.theme_light : t.theme_dark);
}

async function loadMarkdownInto(id, lang) {
  const tryFile = (file) => fetch(CONTENT_DIR + file).then((r) => r.ok ? r.text() : Promise.reject());
  let md = '';
  try {
    md = await tryFile(`${id}.${lang}.md`);
  } catch (_) {
    try { md = await tryFile(`${id}.md`); } catch (_) {}
  }
  if (!md) return;
  marked.use({ mangle: false, headerIds: false });
  const html = marked.parse(md);
  setHTML(id + '-md', html);
}

async function loadI18n() {
  const res = await fetch(CONTENT_DIR + I18N_FILE);
  const txt = await res.text();
  return jsyaml.load(txt) || {};
}

async function loadSiteYaml(lang) {
  const tryFile = (file) => fetch(CONTENT_DIR + file).then((r) => r.ok ? r.text() : Promise.reject());
  let txt = '';
  try {
    txt = await tryFile(`site.${lang}.yml`);
  } catch (_) {
    try { txt = await tryFile('site.yml'); } catch (_) {}
  }
  if (!txt) return {};
  return jsyaml.load(txt) || {};
}

function renderProjectList(projects) {
  const root = qs('#projects-list');
  if (!root) return;
  root.innerHTML = '';
  const list = Array.isArray(projects) ? projects : [];
  const lang = window.__lang || 'zh';
  const linkLabel = lang === 'zh' ? '查看详情' : 'View detail';
  list.forEach((p) => {
    const detailHref = p?.detail || (Array.isArray(p?.links) && p.links[0]?.href) || '#';
    const item = document.createElement('article');
    item.className = 'project-item';
    const top = document.createElement('div');
    top.className = 'project-item__top';
    const title = document.createElement('h3');
    title.className = 'project-item__title';
    title.textContent = p?.title ?? '';
    top.appendChild(title);
    const body = document.createElement('p');
    body.className = 'project-item__desc';
    body.textContent = p?.desc ?? '';
    const link = document.createElement('a');
    link.className = 'project-item__link';
    link.href = detailHref;
    link.textContent = linkLabel;
    if (detailHref.startsWith('http') || detailHref.endsWith('.html')) {
      if (detailHref.startsWith('http')) link.target = '_blank';
      link.rel = 'noreferrer';
    }
    item.appendChild(top);
    item.appendChild(body);
    item.appendChild(link);
    root.appendChild(item);
  });
}

async function main() {
  const lang = getLang();
  window.__lang = lang;
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

  const i18n = await loadI18n();
  window.__i18n = i18n;

  initTheme();
  applyI18n(i18n, lang);

  const themeBtn = qs('#theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.body.dataset.theme === 'light' ? 'light' : 'dark';
      applyTheme(current === 'light' ? 'dark' : 'light');
    });
  }

  qs('#lang-zh')?.addEventListener('click', (e) => { e.preventDefault(); try { localStorage.setItem('ys_lang', 'zh'); } catch (_) {} location.reload(); });
  qs('#lang-en')?.addEventListener('click', (e) => { e.preventDefault(); try { localStorage.setItem('ys_lang', 'en'); } catch (_) {} location.reload(); });

  const site = await loadSiteYaml(lang);

  const titleEl = document.querySelector('title');
  if (titleEl && site?.title) titleEl.textContent = site.title;
  setText('brand-name', site?.brand ?? '杨朔');
  setText('intro-name', site?.intro?.name ?? site?.brand ?? '杨朔');
  setText('intro-meta', site?.intro?.meta ?? '');

  const sep = lang === 'zh' ? '：' : ': ';
  const email = String(site?.contact?.email ?? '');
  const phone = String(site?.contact?.phone ?? '');
  const github = String(site?.contact?.github ?? '');
  const emailLabel = i18n[lang]?.contact_email ?? '邮箱';
  const phoneLabel = i18n[lang]?.contact_phone ?? '电话';
  const ghLabel = i18n[lang]?.contact_github ?? 'GitHub';
  const emailEl = qs('#contact-email');
  if (emailEl) {
    emailEl.textContent = email ? emailLabel + sep + email : emailLabel;
    emailEl.href = email ? 'mailto:' + email : '#';
  }
  const phoneEl = qs('#contact-phone');
  if (phoneEl) {
    phoneEl.textContent = phone ? phoneLabel + sep + phone : phoneLabel;
    phoneEl.href = phone ? 'tel:' + phone : '#';
  }
  const ghEl = qs('#contact-github');
  if (ghEl) {
    ghEl.textContent = github ? ghLabel + sep + github.replace(/^https?:\/\//, '') : ghLabel;
    ghEl.href = github || '#';
  }

  setText('footer-left', site?.footer ?? i18n[lang]?.footer ?? '© 杨朔 2026');
  renderProjectList(site?.projects);

  for (const id of ['about', 'work']) await loadMarkdownInto(id, lang);
}

window.addEventListener('DOMContentLoaded', () => {
  main().catch((err) => { console.error(err); });
});
