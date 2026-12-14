import { content } from './content.mjs';
import { articles } from './journal.mjs';

const media = '/media/';
const svgPaths = {
  search:'<circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/>',
  glass:'<path d="M4 4h16l-8 10L4 4Zm8 10v6m-4 0h8M7 8h10"/>',
  clock:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
  chat:'<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9l-5 3v-3a2 2 0 0 1-1-2V7a2 2 0 0 1 2-2Z"/><path d="M7 10h10m-10 3h6"/>',
  check:'<path d="m5 12 5 5 9-10"/>',
  heart:'<path d="M20 6a4.6 4.6 0 0 0-6.5 0L12 7.5 10.5 6A4.6 4.6 0 0 0 4 12.5l8 8 8-8A4.6 4.6 0 0 0 20 6Z"/>',
  spark:'<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Zm6 11v5m-2.5-2.5h5"/>',
  qr:'<path d="M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM15 15h2v2h-2zm4 0h2v6h-4m-3-8h1m-4 0v3m2 3v2M7 12H3"/>',
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
};

function text(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
  })[character]);
}

function icon(name) {
  return `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${svgPaths[name]}</svg>`;
}

function localize(language, route = '/') {
  if (language !== 'en') return route;
  return `/en${route === '/' || route.startsWith('/#') ? route.slice(1) : route}`;
}

function link(language, label, route, className = '') {
  return `<a class="${className}" href="${localize(language, route)}">${text(label)}</a>`;
}

function picture(file, alt = '', className = '', eager = false) {
  return `<img class="${className}" src="${media + file}" alt="${text(alt)}" decoding="async"${eager ? '' : ' loading="lazy"'}>`;
}

function brand(language, t, { showMark = true } = {}) {
  const mark = showMark ? picture('cocktail-glass.svg', '', 'brand-mark', true) : '';
  return `<a href="${localize(language)}" class="brand">${mark}<span>${text(t.brand)}</span></a>`;
}

function intro(label, title, description) {
  return `<header class="section-intro">
    <p class="eyebrow">${text(label)}</p>
    <h2>${text(title)}</h2>
    ${description ? `<p class="lead">${text(description)}</p>` : ''}
  </header>`;
}

function qrLink(language, caption, style = '', withIcon = false) {
  return `<a class="pill ${style}" data-open-qr href="${localize(language, '/download')}">${withIcon ? icon('qr') : ''}${text(caption)}</a>`;
}

function scanImage(t) {
  return `<img class="scan-code" src="/media/wechat-experience.jpg" alt="${text(t.scan.alt)}" width="430" height="430">`;
}

function header(language, route, t) {
  const alternate = localize(language === 'zh' ? 'en' : 'zh', route === '/404' ? '/' : route);
  return `<header class="site-header">
    <div class="wrap nav-row">
      ${brand(language,t,{ showMark: false })}
      <nav id="menu" aria-label="${text(t.navigation)}">
        ${link(language,t.guides,'/blog')}
        ${link(language,t.access,'/#pricing')}
        ${link(language,t.trial,'/download')}
        ${link(language,t.support,'/contact')}
      </nav>
      <div class="nav-actions">
        <a class="language-switch" data-language href="${alternate}" lang="${language === 'zh' ? 'en' : 'zh-CN'}"
          hreflang="${language === 'zh' ? 'en' : 'zh-CN'}" aria-label="${text(t.switchLabel)}">${text(t.alternate)}</a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="menu" aria-label="${text(t.menu)}"><span></span><span></span></button>
      </div>
    </div>
  </header>`;
}

function footer(language, t) {
  return `<footer class="section footer">
    <div class="wrap">
      <div class="footer-top">
        <div>${brand(language,t)}<p class="muted">${text(t.footerIntro)}</p></div>
        <div><h2>${text(t.features)}</h2>${link(language,t.features,'/#features')}${link(language,t.access,'/#pricing')}${link(language,t.trial,'/download')}</div>
        <div><h2>${text(t.brand)}</h2>${link(language,t.home,'/')}${link(language,t.guides,'/blog')}${link(language,t.support,'/contact')}</div>
        <div><h2>${text(t.legal)}</h2>${link(language,t.terms,'/legal/terms')}${link(language,t.privacy,'/legal/privacy')}</div>
      </div>
      <div class="footer-meta"><small>© 2026 ${text(t.brand)}</small><small>${text(t.responsible)}</small></div>
    </div>
  </footer>`;
}

function qrBubble(t) {
  return `<div class="try-widget">
    <button class="try-toggle" type="button" data-open-qr aria-haspopup="dialog" aria-controls="wechat-dialog">
      ${icon('qr')}<span>${text(t.trial)}</span>
    </button>
    <dialog id="wechat-dialog" class="try-bubble" aria-labelledby="wechat-title">
      <button class="dialog-close" data-close-qr type="button" aria-label="${text(t.scan.close)}">${icon('close')}</button>
      <h2 id="wechat-title">${text(t.scan.title)}</h2>
      <p class="muted">${text(t.scan.intro)}</p>
      ${scanImage(t)}
      <a class="save-code" href="/media/wechat-experience.jpg" download="mixology-lab-wechat.jpg">${text(t.scan.save)}</a>
      <p class="scan-hint muted">${text(t.scan.hint)}</p>
    </dialog>
  </div>`;
}

function phone(t, screen, className = '') {
  const p = t.phone;
  const status = `<div class="device-status"><span>${p.time}</span><i></i><span>◒ ▰</span></div>`;
  let body;
  if (screen === 'browse') {
    body = `<p class="device-heading">${text(p.intro)}</p><p class="device-search">${icon('search')}${text(p.find)}</p>
      ${picture('banner-negroni.jpg','','device-banner',true)}
      <div class="device-tabs">${p.tabs.map(item => `<span>${text(item)}</span>`).join('')}</div>
      <div class="device-cards">${p.cards.map((item,index) => `<div>${picture(index === 0 ? 'citrus-highball.jpg' : 'negroni.jpg','')}<p>${text(item)}</p></div>`).join('')}</div>`;
  } else if (screen === 'make') {
    body = `<p class="device-heading">${text(p.title)}</p><span class="device-caption">01 / 03</span>
      ${picture('citrus-pour.jpg','','device-banner')}
      <p class="device-subheading">${text(p.step)}</p><div class="device-timer">${icon('clock')}<b>00:15</b><span>${text(p.timer)}</span></div>`;
  } else if (screen === 'community') {
    body = `<p class="device-heading">${text(p.edit)}</p><span class="device-caption">${text(p.draft)}</span>
      ${picture('citrus-highball.jpg','','device-banner')}
      <div class="device-list">${p.fields.map(field => `<p>${text(field)}${icon('arrow')}</p>`).join('')}</div>
      <span class="device-button">${text(p.submit)}</span>`;
  } else {
    body = `<p class="device-heading">${text(p.recipe)}</p>${picture('gin-fizz.jpg','','device-banner')}
      <p class="device-subheading">${text(p.serving)} <span>− &nbsp; 1 &nbsp; +</span></p>
      <div class="device-list">${p.measures.map((name,index) => `<p>${text(name)}<span>${['45 mL','20 mL','60 mL'][index]}</span></p>`).join('')}</div>
      <span class="device-button">${text(p.make)}</span>`;
  }
  return `<div class="device device-${screen} ${className}" aria-hidden="true">${status}<div class="device-body">${body}</div></div>`;
}

function journalCards(language, t) {
  return `<div class="journal-grid">${articles.map(article => {
    const copy = article[language];
    return `<article class="journal-card">
      <a href="${localize(language,'/blog/' + article.slug)}">
        <div class="journal-image position-${article.position}">${picture(article.image)}</div>
        <div class="journal-card-copy">
          <p class="eyebrow">${text(copy.tag)}</p>
          <h3>${text(copy.title)}</h3>
          <p class="muted">${text(copy.intro)}</p>
          <span class="read-link">${text(t.journal.read)} ${icon('arrow')}</span>
        </div>
      </a>
    </article>`;
  }).join('')}</div>`;
}

function faq(t) {
  return `<section class="section" id="faq">
    <div class="wrap faq">
      <div class="faq-art" aria-hidden="true">${picture('bar-pour.jpg')}</div>
      <div>
        <p class="eyebrow">${text(t.faq.label)}</p>
        <h2>${text(t.faq.title)}</h2>
        <div class="faq-list">${t.faq.items.map(([question,answer]) => `<details>
          <summary>${text(question)}</summary><p class="muted">${text(answer)}</p>
        </details>`).join('')}</div>
      </div>
    </div>
  </section>`;
}

function home(language, t) {
  return `<section class="hero">
    <div class="hero-copy wrap">
      <p class="hero-label"><img src="/media/cocktail-glass.svg" alt="" width="18" height="18">${text(t.hero.label)}</p>
      <h1>${t.hero.title.map(line => `<span>${text(line)}</span>`).join(' ')}</h1>
      <p class="lead">${text(t.hero.intro)}</p>
      ${qrLink(language,t.hero.action,'pill-dark')}
    </div>
    <div class="hero-phone" aria-hidden="true">${phone(t,'browse')}</div>
  </section>
  <section class="section benefits" id="benefits" aria-label="${text(t.features)}">
    <div class="wrap benefit-grid">${t.benefits.map(([title,file,alt,position]) => `<article class="benefit position-${position}">
      ${picture(file,alt)}<h2>${text(title)}</h2>
    </article>`).join('')}</div>
  </section>
  <section class="section" id="features" aria-label="${text(t.features)}">
    <div class="wrap feature-list">${t.featureRows.map(([label,title,description,screen,symbol]) => `<article class="feature">
      <div class="feature-art art-${screen}">
        ${picture({browse:'banner-negroni.jpg',make:'citrus-pour.jpg',community:'card-night.jpg'}[screen],'','feature-photo')}
        ${phone(t,screen)}
      </div>
      <div class="feature-copy">
        <p class="eyebrow">${icon(symbol)}${text(label)}</p>
        <h2>${text(title)}</h2><p class="lead">${text(description)}</p>
      </div>
    </article>`).join('')}</div>
  </section>
  <section class="section spotlight" id="main-feature">
    ${intro(t.spotlight.label,t.spotlight.title,t.spotlight.intro)}
    <div class="spotlight-art" aria-hidden="true">${phone(t,'recipe')}</div>
    <ul class="spotlight-points">${t.spotlight.points.map(([symbol,label]) => `<li>${icon(symbol)}${text(label)}</li>`).join('')}</ul>
  </section>
  <section class="section" id="testimonials">
    <div class="wrap">
      ${intro(t.journal.label,t.journal.title,t.journal.intro)}
      ${journalCards(language,t)}
      <div class="center">${link(language,t.journal.more,'/blog','pill pill-dark')}</div>
    </div>
  </section>
  <section class="section start" id="pricing">
    ${intro(t.start.label,t.start.title,t.start.intro)}
    <div class="start-cards">${t.start.cards.map(card => `<article class="start-card">
      <div class="start-card-top">
        <h3>${text(card.name)}</h3>
        <p class="muted">${text(card.detail)}</p>
        <div class="start-emphasis"><strong>${text(card.emphasis)}</strong><span>${text(card.caption)}</span></div>
        ${qrLink(language,t.start.action,'pill-light')}
      </div>
      <div class="start-list">
        <p>${text(card.includes)}</p>
        <ul>${card.points.map(([symbol,point]) => `<li>${icon(symbol)}${text(point)}</li>`).join('')}</ul>
      </div>
    </article>`).join('')}</div>
    <p class="fine-print">${text(t.start.note)}</p>
  </section>
  ${faq(t)}
  <section class="section">
    <div class="wrap cta">
      <div class="cta-copy"><h2>${text(t.cta.title)}</h2><p class="lead">${text(t.cta.intro)}</p>${qrLink(language,t.hero.action,'pill-light')}</div>
    </div>
  </section>`;
}

function download(t) {
  return `<section class="page-hero download-hero wrap">
    <p class="eyebrow">${text(t.trial)}</p>
    <h1>${text(t.scan.title)}</h1><p class="lead">${text(t.scan.intro)}</p>
    <div class="download-panel">
      ${scanImage(t)}
      <a class="pill pill-light" href="/media/wechat-experience.jpg" download="mixology-lab-wechat.jpg">${text(t.scan.save)}</a>
      <p class="muted">${text(t.scan.hint)}</p>
    </div>
  </section>`;
}

function contact(language,t) {
  const support = t.supportPage;
  return `<section class="page-hero wrap">
    <h1>${text(support.title)}</h1><p class="lead">${text(support.intro)}</p>
    <div class="support-steps">${support.steps.map(([heading,desc])=>`<article><h2>${text(heading)}</h2><p class="muted">${text(desc)}</p></article>`).join('')}</div>
    ${qrLink(language,t.hero.action,'pill-light',true)}
    <p class="fine-print">${text(support.extra)}</p>
  </section>${faq(t)}`;
}

function blog(language,t) {
  return `<section class="page-hero wrap"><p class="eyebrow">${text(t.journal.label)}</p>
    <h1>${text(t.journal.title)}</h1><p class="lead">${text(t.journal.intro)}</p>
    ${journalCards(language,t)}
  </section>`;
}

function articlePage(language,t,article) {
  const copy = article[language];
  return `<article class="page-hero wrap article-page">
    ${link(language,t.journal.back,'/blog','back-link')}
    <p class="eyebrow">${text(copy.tag)}</p><h1>${text(copy.title)}</h1><p class="lead">${text(copy.intro)}</p>
    <div class="article-cover position-${article.position}">${picture(article.image,'','',true)}</div>
    <div class="prose">${copy.sections.map(([heading,description]) => `<section><h2>${text(heading)}</h2><p>${text(description)}</p></section>`).join('')}
    ${qrLink(language,t.hero.action,'pill-light',true)}</div>
  </article>`;
}

function policy(language,t,page) {
  return `<article class="page-hero wrap article-page">
    <h1>${text(page.title)}</h1><p class="lead">${text(page.intro)}</p>
    <div class="prose">${page.parts.map(([heading,description]) => `<section><h2>${text(heading)}</h2><p>${text(description)}</p></section>`).join('')}
    ${link(language,t.support,'/contact','pill pill-dark')}</div>
  </article>`;
}

const routes = ['/', '/blog', '/download', '/contact', '/legal/terms', '/legal/privacy', '/404',
  ...articles.map(article => '/blog/' + article.slug)];
export const pages = Object.keys(content).flatMap(language =>
  routes.map(route => ({ language, route, path: localize(language,route) })));

export function render(language, route) {
  const t = content[language];
  let title = t.brand;
  let description = t.meta;
  let body;
  const article = articles.find(item => '/blog/' + item.slug === route);
  if (article) {
    title = article[language].title;
    description = article[language].intro;
    body = articlePage(language,t,article);
  } else {
    switch (route) {
      case '/': body = home(language,t); break;
      case '/blog': title = t.guides; body = blog(language,t); break;
      case '/download': title = t.trial; body = download(t); break;
      case '/contact': title = t.support; body = contact(language,t); break;
      case '/legal/terms': title = t.termsPage.title; body = policy(language,t,t.termsPage); break;
      case '/legal/privacy': title = t.privacyPage.title; body = policy(language,t,t.privacyPage); break;
      default: {
        const [heading, caption, back] = t.notFound;
        title = heading;
        body = `<section class="page-hero wrap"><h1>${text(heading)}</h1><p class="lead">${text(caption)}</p>${link(language,back,'/','pill pill-light')}</section>`;
      }
    }
  }
  return `<!doctype html>
<html lang="${t.lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#000000">
  <meta name="description" content="${text(description)}">
  <meta property="og:title" content="${text(title)}">
  <meta property="og:description" content="${text(description)}">
  <meta property="og:image" content="/media/banner-negroni.jpg">
  <link rel="alternate" hreflang="zh-CN" href="${localize('zh',route)}">
  <link rel="alternate" hreflang="en" href="${localize('en',route)}">
  <link rel="alternate" hreflang="x-default" href="${localize('zh',route)}">
  <link rel="icon" href="/media/cocktail-glass.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/styles.css">
  <script defer src="/site.js"></script>
  <title>${text(title === t.brand ? title : `${title} · ${t.brand}`)}</title>
</head>
<body>
  <a class="skip-link" href="#content">${text(t.skip)}</a>
  ${header(language,route,t)}
  <main id="content">${body}</main>
  ${footer(language,t)}
  ${qrBubble(t)}
</body>
</html>
`;
}
