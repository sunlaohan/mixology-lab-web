import { content } from './content.mjs';
import { articles } from './journal.mjs';

const media = '/media/';
const scanCode = media + 'wechat-experience.jpg';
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
  return route === '/' ? '/en' : '/en' + route;
}

function link(label, href, className = '') {
  const classAttribute = className ? ` class="${className}"` : '';
  return `<a${classAttribute} href="${href}">${text(label)}</a>`;
}

function picture(file, alt = '', className = '', eager = false) {
  return `<img class="${className}" src="${media + file}" alt="${text(alt)}" decoding="async"${eager ? '' : ' loading="lazy"'}>`;
}

function brand(language, t) {
  return `<a href="${localize(language)}" class="brand">${picture('brand-logo.png', '', 'brand-mark', true)}<span>${text(t.brand)}</span></a>`;
}

function intro(label, title, description) {
  return `<header class="section-intro">
    ${label ? `<p class="eyebrow">${text(label)}</p>` : ''}
    <h2>${text(title)}</h2>
    ${description ? `<p class="lead">${text(description)}</p>` : ''}
  </header>`;
}

function qrLink(caption, style) {
  return `<a class="pill ${style}" data-open-qr href="${scanCode}" aria-haspopup="dialog" aria-controls="wechat-dialog">${text(caption)}</a>`;
}

function header(language, t, sectionBase) {
  const alternate = localize(language === 'zh' ? 'en' : 'zh');
  const menuLinks = [
    [t.guides, '#journal'],
    [t.access, '#pricing'],
    [t.support, '#support'],
  ].map(([label, target]) => link(label, sectionBase + target)).join('\n        ');

  return `<header class="site-header">
    <div class="wrap nav-row">
      ${brand(language,t)}
      <nav id="menu" aria-label="${text(t.navigation)}">
        ${menuLinks}
      </nav>
      <div class="nav-actions">
        <a class="language-switch" data-language href="${alternate}" lang="${language === 'zh' ? 'en' : 'zh-CN'}"
          hreflang="${language === 'zh' ? 'en' : 'zh-CN'}" aria-label="${text(t.switchLabel)}">${text(t.alternate)}</a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="menu" aria-label="${text(t.menu)}"><span></span><span></span></button>
      </div>
    </div>
  </header>`;
}

function footer(language, t, sectionBase) {
  return `<footer class="section footer">
    <div class="wrap">
      <div class="footer-top">
        <div>${brand(language,t)}<p class="muted">${text(t.footerIntro)}</p></div>
        <div><h2>${text(t.features)}</h2>${link(t.features,sectionBase + '#features')}${link(t.access,sectionBase + '#pricing')}</div>
        <div><h2>${text(t.brand)}</h2>${link(t.home,localize(language))}${link(t.guides,sectionBase + '#journal')}${link(t.support,sectionBase + '#support')}</div>
        <div><h2>${text(t.legal)}</h2>${link(t.terms,sectionBase + '#terms')}${link(t.privacy,sectionBase + '#privacy')}</div>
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
      <img class="scan-code" src="${scanCode}" alt="${text(t.scan.alt)}" width="430" height="430">
      <a class="save-code" href="${scanCode}" download="mixology-lab-wechat.jpg">${text(t.scan.save)}</a>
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
    return `<article class="journal-card" id="${article.slug}">
        <div class="journal-image position-${article.position}">${picture(article.image)}</div>
        <div class="journal-card-copy">
          <p class="eyebrow">${text(copy.tag)}</p>
          <h3 id="${article.slug}-title">${text(copy.title)}</h3>
          <p class="muted">${text(copy.intro)}</p>
        </div>
        <details class="journal-entry" name="journal" data-anchor-reveal>
          <summary class="read-link" aria-describedby="${article.slug}-title">
            <span class="read-open">${text(t.journal.read)}</span>
            <span class="read-close">${text(t.journal.close)}</span>
            ${icon('arrow')}
          </summary>
          <div class="reading-copy">${copy.sections.map(([heading, description]) => `<section><h4>${text(heading)}</h4><p>${text(description)}</p></section>`).join('')}</div>
        </details>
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
      ${qrLink(t.hero.action,'pill-dark')}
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
  <section class="section" id="journal" data-nav-section>
    <div class="wrap" id="testimonials">
      ${intro(t.journal.label,t.journal.title,t.journal.intro)}
      ${journalCards(language,t)}
    </div>
  </section>
  <section class="section start" id="pricing" data-nav-section>
    ${intro(t.start.label,t.start.title,t.start.intro)}
    <div class="start-cards">${t.start.cards.map(card => `<article class="start-card">
      <div class="start-card-top">
        <h3>${text(card.name)}</h3>
        <p class="muted">${text(card.detail)}</p>
        <div class="start-emphasis"><strong>${text(card.emphasis)}</strong><span>${text(card.caption)}</span></div>
        ${qrLink(t.start.action,'pill-light')}
      </div>
      <div class="start-list">
        <p>${text(card.includes)}</p>
        <ul>${card.points.map(([symbol,point]) => `<li>${icon(symbol)}${text(point)}</li>`).join('')}</ul>
      </div>
    </article>`).join('')}</div>
    <p class="fine-print">${text(t.start.note)}</p>
  </section>
  ${support(t)}
  ${policies(t)}`;
}

function support(t) {
  const copy = t.supportPage;
  return `<section class="section" id="support" data-nav-section>
    <div class="wrap">
      ${intro('',t.support,copy.intro)}
      <div class="support-steps">${copy.steps.map(([heading, description]) => `<article><h3>${text(heading)}</h3><p class="muted">${text(description)}</p></article>`).join('')}</div>
      <p class="fine-print">${text(copy.extra)}</p>
    </div>
    ${faq(t)}
  </section>`;
}

function policies(t) {
  const entries = [['terms', t.termsPage], ['privacy', t.privacyPage]];
  return `<section class="wrap policies" aria-label="${text(t.legal)}">
    ${entries.map(([id, copy]) => `<details id="${id}" data-anchor-reveal>
      <summary>${text(copy.title)}</summary>
      <div class="reading-copy">
        <p>${text(copy.intro)}</p>
        ${copy.parts.map(([heading, description]) => `<section><h3>${text(heading)}</h3><p>${text(description)}</p></section>`).join('')}
        ${link(t.support,'#support','pill pill-dark')}
      </div>
    </details>`).join('')}
  </section>`;
}

const routes = ['/', '/404'];
export const pages = Object.keys(content).flatMap(language =>
  routes.map(route => ({ language, route, path: localize(language,route) })));

export function render(language, route) {
  const t = content[language];
  const isHome = route === '/';
  const homePath = localize(language);
  const sectionBase = isHome ? '' : homePath;
  const [heading, caption, back] = t.notFound;
  const title = isHome ? t.brand : `${heading} · ${t.brand}`;
  const description = isHome ? t.meta : caption;
  const body = isHome ? home(language,t) : `<section class="page-hero wrap"><h1>${text(heading)}</h1><p class="lead">${text(caption)}</p>${link(back,homePath,'pill pill-light')}</section>`;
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
  <link rel="icon" href="/media/brand-logo.png" type="image/png" sizes="144x144">
  <link rel="stylesheet" href="/styles.css">
  <script defer src="/site.js"></script>
  <title>${text(title)}</title>
</head>
<body>
  <a class="skip-link" href="#content">${text(t.skip)}</a>
  ${header(language,t,sectionBase)}
  <main id="content">${body}</main>
  ${footer(language,t,sectionBase)}
  ${qrBubble(t)}
</body>
</html>
`;
}
