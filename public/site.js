const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu');

function toggleMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menu.toggleAttribute('data-open', open);
}

menuButton.addEventListener('click', () => {
  toggleMenu(menuButton.getAttribute('aria-expanded') === 'false');
});
menu.addEventListener('click', (event) => {
  if (event.target.closest('a')) toggleMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.hasAttribute('data-open')) {
    toggleMenu(false);
    menuButton.focus();
  }
});

const languageLink = document.querySelector('[data-language]');
const alternatePath = languageLink.getAttribute('href');
const sectionLinks = menu.querySelectorAll('a[href*="#"]');

function revealContent(target) {
  const disclosure = target?.matches('details[data-anchor-reveal]')
    ? target
    : target?.querySelector(':scope > details[data-anchor-reveal]');
  if (disclosure) disclosure.open = true;
}

function syncHashNavigation() {
  const startSection = location.hash === '#wechat' ? document.getElementById('pricing') : null;
  if (startSection) {
    history.replaceState(history.state, '', '#pricing');
    startSection.scrollIntoView();
  }

  languageLink.href = alternatePath + location.hash;
  const target = document.getElementById(location.hash.slice(1));
  const section = target?.closest('[data-nav-section]');
  revealContent(target);
  for (const link of sectionLinks) {
    if (section?.id === link.hash.slice(1)) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }
}
syncHashNavigation();
window.addEventListener('hashchange', syncHashNavigation);
document.addEventListener('click', (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest('a[href^="#"]');
  if (link) revealContent(document.getElementById(link.hash.slice(1)));
});

const qrDialog = document.querySelector('#wechat-dialog');
let qrTrigger;
document.querySelectorAll('[data-open-qr]').forEach(trigger => {
  trigger.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !qrDialog.showModal) return;
    event.preventDefault();
    toggleMenu(false);
    qrTrigger = trigger;
    qrDialog.showModal();
  });
});
qrDialog.querySelector('[data-close-qr]').addEventListener('click', () => qrDialog.close());
qrDialog.addEventListener('click', (event) => {
  if (event.target === qrDialog) {
    const box = qrDialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) qrDialog.close();
  }
});
qrDialog.addEventListener('close', () => qrTrigger?.focus());
