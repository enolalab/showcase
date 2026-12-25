import type { Product, Registry } from '../types';
import { esc, observeReveal } from '../utils';
import { getTheme, setTheme, type Theme } from '../theme';
import { getLang, toggleLang, UI_TEXT, PRODUCT_SUMMARIES_VI } from '../i18n';
import { navigate } from '../router';
import { getProductDocs } from '../docs';

const GITHUB_SVG = `<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>`;
const SUN_SVG = `<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
const MOON_SVG = `<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
const ARROW_DOWN_SVG = `<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>`;

let navbarScrollListenerAttached = false;

const navbarScrollHandler = (): void => {
  document.getElementById('navbar')?.classList.toggle('scrolled', window.scrollY > 16);
};

function externalLinkAttributes(url: string): string {
  return `href="${esc(url)}" target="_blank" rel="noopener noreferrer"`;
}

function getCategoryCounts(products: Product[]): Array<[string, number]> {
  const counts = new Map<string, number>();
  for (const product of products) {
    counts.set(product.category, (counts.get(product.category) ?? 0) + 1);
  }
  return Array.from(counts.entries());
}

function renderIndexRow(product: Product): string {
  const lang = getLang();
  const copy = UI_TEXT[lang];
  const summary = lang === 'vi' ? (PRODUCT_SUMMARIES_VI[product.id] ?? product.summary) : product.summary;

  const rowClass = product.featured ? 'index-row index-row--featured' : 'index-row';
  const featuredBadge = product.featured
    ? `<span class="badge-featured">${esc(copy.featuredBadge)}</span>`
    : '';
  const summaryClass = product.featured
    ? 'index-row__summary index-row__summary--featured'
    : 'index-row__summary';

  const hasInternalDocs = Boolean(getProductDocs(product.id, lang));
  const docsLink = hasInternalDocs
    ? `<a class="index-link index-link--primary" href="/docs/${esc(product.id)}" data-doc-product="${esc(product.id)}">${esc(copy.linkDocs)}</a>`
    : `<a class="index-link index-link--primary" ${externalLinkAttributes(product.docsUrl)}>${esc(copy.linkDocs)}</a>`;

  const links = [
    docsLink,
    `<a class="index-link" ${externalLinkAttributes(product.repoUrl)}>${esc(copy.linkSource)}</a>`,
    product.releaseUrl
      ? `<a class="index-link" ${externalLinkAttributes(product.releaseUrl)}>${esc(copy.linkReleases)}</a>`
      : '',
  ].join('');

  return `
    <article class="${rowClass}">
      <div class="index-row__identity">
        <div class="index-row__title-wrap">
          <h3 class="index-row__title">${esc(product.name)}</h3>
          ${featuredBadge}
        </div>
        <span class="index-row__category">${esc(product.category)}</span>
      </div>
      <div class="index-row__details">
        <p class="${summaryClass}">${esc(summary)}</p>
        <div class="product-stack" aria-label="Technology stack">
          ${product.techStack.map((tech) => `<span class="product-stack__item">${esc(tech)}</span>`).join('')}
        </div>
      </div>
      <div class="index-row__status">
        <span class="product-status product-status--${esc(product.status)}">${esc(product.status)}</span>
      </div>
      <div class="index-row__links">${links}</div>
    </article>`;
}

function toolbarHTML(): string {
  const theme = getTheme();
  const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark';
  const lang = getLang();
  const copy = UI_TEXT[lang];
  return `
    <button
      class="lang-toggle"
      id="lang-toggle"
      type="button"
      aria-label="${esc(copy.switchLangLabel)}"
      title="${esc(copy.switchLangLabel)}"
    >${lang === 'en' ? 'VI' : 'EN'}</button>
    <button
      class="toolbar__btn"
      id="theme-toggle"
      type="button"
      aria-label="Switch to ${nextTheme} theme"
      aria-pressed="${theme === 'dark'}"
      title="Switch to ${nextTheme} theme"
    >
      ${theme === 'dark' ? SUN_SVG : MOON_SVG}
    </button>`;
}

export function renderHome(app: HTMLElement, data: Registry): void {
  const lang = getLang();
  const copy = UI_TEXT[lang];
  const products = data.products;
  const categoryCounts = getCategoryCounts(products);
  const entryLabel = products.length === 1 ? copy.entrySingular : copy.entryPlural;

  app.innerHTML = `
    <div class="page-shell">
      <header class="nav" id="navbar">
        <div class="nav__inner">
          <a href="/" class="nav__brand" aria-label="Enolalab home">
            <img class="nav__logo" src="/logo.png" alt="Enolalab logo" />
            <span class="nav__wordmark">enolalab</span>
          </a>
          <nav class="nav__links" id="nav-links" aria-label="Primary navigation">
            <a href="#products" class="nav__link">${esc(copy.navProducts)}</a>
            <a ${externalLinkAttributes('https://github.com/enolalab/showcase')} class="nav__link">${GITHUB_SVG} GitHub</a>
            ${toolbarHTML()}
          </nav>
          <button class="nav__toggle" id="nav-toggle" type="button" aria-label="Open navigation menu" aria-controls="nav-links" aria-expanded="false">
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>

      <main class="main">
        <section class="hero" id="hero">
          <div class="container hero__grid">
            <div class="hero__main">
              <span class="eyebrow">${esc(copy.heroEyebrow)}</span>
              <h1 class="hero__title">${esc(copy.heroTitle)}</h1>
              <div class="hero__actions">
                <a href="#products" class="btn btn--primary">
                  <span>${esc(copy.heroCta)}</span>
                  ${ARROW_DOWN_SVG}
                </a>
              </div>
            </div>

            <aside class="summary-card" aria-label="${esc(copy.summaryLabel)}">
              <div class="summary-card__head">
                <span class="summary-card__label">${esc(copy.summaryLabel)}</span>
                <span class="summary-card__count">${products.length} ${esc(entryLabel)}</span>
              </div>
              <dl class="summary-card__grid">
                ${categoryCounts
                  .map(
                    ([category, count]) => `
                  <div class="summary-card__item">
                    <dt class="summary-card__dt">${esc(category)}</dt>
                    <dd class="summary-card__dd">${count}</dd>
                  </div>`,
                  )
                  .join('')}
              </dl>
            </aside>
          </div>
        </section>

        <section class="index-section reveal" id="products" aria-labelledby="products-title">
          <div class="container">
            <div class="index-header">
              <div class="index-header__left">
                <span class="eyebrow">${esc(copy.indexEyebrow)}</span>
                <h2 class="index-header__title" id="products-title">${esc(copy.indexTitle(products.length))}</h2>
              </div>
              <span class="index-header__note">${esc(copy.indexNote)}</span>
            </div>

            <div class="index-cols" aria-hidden="true">
              <div class="index-cols__identity">${esc(copy.colProduct)}</div>
              <div class="index-cols__details">${esc(copy.colDetails)}</div>
              <div class="index-cols__status">${esc(copy.colStatus)}</div>
              <div class="index-cols__links">${esc(copy.colLinks)}</div>
            </div>

            <div class="index-table">
              ${products.map((product) => renderIndexRow(product)).join('')}
            </div>
          </div>
        </section>
      </main>

      <footer class="footer">
        <div class="container footer__inner">
          <div class="footer__brand-group">
            <img class="footer__logo" src="/logo.png" alt="Enolalab logo" />
            <div class="footer__meta">
              <span class="footer__wordmark">enolalab</span>
              <span class="footer__tag">${esc(copy.footerTag)}</span>
            </div>
          </div>
          <a ${externalLinkAttributes('https://github.com/enolalab/showcase')} class="footer__link">GitHub</a>
        </div>
      </footer>
    </div>
  `;

  initNavbar();
  app.querySelectorAll('[data-doc-product]').forEach((el) => {
    el.addEventListener('click', (event) => {
      event.preventDefault();
      const productId = (el as HTMLElement).dataset.docProduct;
      if (productId) navigate('docs', productId);
    });
  });
  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    toggleLang();
    renderHome(app, data);
  });
  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    const nextTheme: Theme = getTheme() === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    renderHome(app, data);
  });
  observeReveal('.reveal');
}

function initNavbar(): void {
  const nav = document.getElementById('navbar');
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  if (!nav || !toggle || !links) return;

  const closeMenu = (): void => {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation menu');
  };

  if (!navbarScrollListenerAttached) {
    window.addEventListener('scroll', navbarScrollHandler);
    navbarScrollListenerAttached = true;
  }
  navbarScrollHandler();
  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  });
  links.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
}
