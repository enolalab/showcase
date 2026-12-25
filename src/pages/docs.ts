import type { DocBlock, DocPage, Product, ProductDocs, Registry } from '../types';
import { getProductById } from '../data';
import { getProductDocs } from '../docs';
import { esc } from '../utils';
import { getTheme, setTheme, type Theme } from '../theme';
import { getLang, toggleLang, UI_TEXT, PRODUCT_SUMMARIES_VI } from '../i18n';
import { navigate } from '../router';

const SUN_SVG = `<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
const MOON_SVG = `<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
const SEARCH_SVG = `<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`;
const COPY_SVG = `<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
const CHECK_SVG = `<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
const MENU_SVG = `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`;

let searchShortcutAttached = false;

function formatInline(raw: string): string {
  return esc(raw)
    .replace(/`([^`]+)`/g, '<code class="doc-inline-code">$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

function renderBlock(block: DocBlock, index: number, copyLabel: string): string {
  switch (block.type) {
    case 'h2':
      return `<h2 class="doc-h2" id="${esc(block.id)}"><a href="#${esc(block.id)}" class="doc-anchor" aria-label="Link to ${esc(block.text)}">#</a>${esc(block.text)}</h2>`;
    case 'p':
      return `<p class="doc-p">${formatInline(block.text)}</p>`;
    case 'code': {
      const codeId = `doc-code-${index}`;
      return `
        <div class="doc-code">
          <div class="doc-code__head">
            <span class="doc-code__title">${esc(block.title ?? block.lang ?? 'shell')}</span>
            <button type="button" class="doc-code__copy" data-copy-target="${codeId}" aria-label="${esc(copyLabel)}">
              ${COPY_SVG}<span>${esc(copyLabel)}</span>
            </button>
          </div>
          <pre class="doc-code__pre"><code id="${codeId}">${esc(block.code)}</code></pre>
        </div>`;
    }
    case 'callout':
      return `
        <aside class="doc-callout doc-callout--${esc(block.tone)}">
          <span class="doc-callout__title">${esc(block.title)}</span>
          <p class="doc-callout__body">${formatInline(block.text)}</p>
        </aside>`;
    case 'ul':
      return `<ul class="doc-list">${block.items.map((item) => `<li>${formatInline(item)}</li>`).join('')}</ul>`;
    case 'ol':
      return `<ol class="doc-list doc-list--ordered">${block.items.map((item) => `<li>${formatInline(item)}</li>`).join('')}</ol>`;
    case 'table':
      return `
        <div class="doc-table-wrap">
          <table class="doc-table">
            <thead>
              <tr>${block.headers.map((header) => `<th>${esc(header)}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${block.rows
                .map((row) => `<tr>${row.map((cell) => `<td>${formatInline(cell)}</td>`).join('')}</tr>`)
                .join('')}
            </tbody>
          </table>
        </div>`;
  }
}

function flattenPages(docs: ProductDocs): DocPage[] {
  return docs.groups.flatMap((group) => group.pages);
}

function buildSearchIndex(docs: ProductDocs): Array<{ slug: string; title: string; section?: string; snippet: string }> {
  const entries: Array<{ slug: string; title: string; section?: string; snippet: string }> = [];
  for (const group of docs.groups) {
    for (const page of group.pages) {
      entries.push({
        slug: page.slug,
        title: page.title,
        snippet: page.lead,
      });
      for (const block of page.blocks) {
        if (block.type === 'h2') {
          entries.push({
            slug: page.slug,
            title: page.title,
            section: block.text,
            snippet: `${group.label} · ${page.title}`,
          });
        }
      }
    }
  }
  return entries;
}

function externalLinkAttributes(url: string): string {
  return `href="${esc(url)}" target="_blank" rel="noopener noreferrer"`;
}

function renderNotFound(app: HTMLElement): void {
  const copy = UI_TEXT[getLang()];
  app.innerHTML = `
    <div class="page-shell">
      <main class="main container" style="padding-top:96px;padding-bottom:96px;">
        <span class="eyebrow">404 / NOT FOUND</span>
        <h1 class="hero__title" style="margin-top:16px;margin-bottom:24px;">${esc(copy.notFoundTitle)}</h1>
        <a href="/" class="btn btn--primary" id="docs-back-home">${esc(copy.backToCatalogue)}</a>
      </main>
    </div>`;
  document.getElementById('docs-back-home')?.addEventListener('click', (event) => {
    event.preventDefault();
    navigate('home');
  });
}

export function renderDocs(
  app: HTMLElement,
  registry: Registry,
  productId: string,
  pageSlug?: string,
): void {
  const lang = getLang();
  const copy = UI_TEXT[lang];
  const product: Product | undefined = getProductById(registry, productId);
  const docs = getProductDocs(productId, lang);
  if (!product || !docs) {
    renderNotFound(app);
    return;
  }

  const productSummary = lang === 'vi' ? (PRODUCT_SUMMARIES_VI[product.id] ?? product.summary) : product.summary;

  const allPages = flattenPages(docs);
  const currentIndex = pageSlug
    ? Math.max(0, allPages.findIndex((page) => page.slug === pageSlug))
    : 0;
  const page = allPages[currentIndex];
  const prevPage = currentIndex > 0 ? allPages[currentIndex - 1] : undefined;
  const nextPage = currentIndex < allPages.length - 1 ? allPages[currentIndex + 1] : undefined;
  const headings = page.blocks.filter((block): block is Extract<DocBlock, { type: 'h2' }> => block.type === 'h2');

  const theme = getTheme();
  const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark';
  const searchIndex = buildSearchIndex(docs);

  document.title = `${page.title} — ${product.name} | Enolalab Docs`;

  app.innerHTML = `
    <div class="page-shell docs-shell">
      <header class="nav docs-nav" id="navbar">
        <div class="docs-nav__inner">
          <div class="docs-nav__left">
            <button type="button" class="docs-menu-btn" id="docs-sidebar-toggle" aria-label="Toggle documentation menu" aria-expanded="false">
              ${MENU_SVG}
            </button>
            <a href="/" class="nav__brand" data-nav-home aria-label="Enolalab catalogue home">
              <img class="nav__logo" src="/logo.png" alt="Enolalab logo" />
              <span class="nav__wordmark">enolalab</span>
            </a>
            <span class="docs-nav__sep" aria-hidden="true">/</span>
            <a href="/docs/${esc(product.id)}" class="docs-nav__product" data-doc-page="${esc(allPages[0].slug)}">${esc(product.name)}</a>
            <span class="product-status product-status--${esc(product.status)}">${esc(product.status)}</span>
          </div>

          <div class="docs-nav__right">
            <button type="button" class="docs-search-btn" id="docs-search-open" aria-label="${esc(copy.searchPlaceholder)}">
              ${SEARCH_SVG}
              <span>${esc(copy.searchPlaceholder)}</span>
              <kbd>⌘K</kbd>
            </button>
            <a ${externalLinkAttributes(product.repoUrl)} class="nav__link docs-nav__ext">GitHub</a>
            ${product.releaseUrl ? `<a ${externalLinkAttributes(product.releaseUrl)} class="nav__link docs-nav__ext">${esc(copy.linkReleases)}</a>` : ''}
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
            </button>
          </div>
        </div>
      </header>

      <div class="docs-grid">
        <aside class="docs-sidebar" id="docs-sidebar" aria-label="Documentation navigation">
          <div class="docs-sidebar__meta">
            <span class="eyebrow">${esc(product.category)}</span>
            <p class="docs-sidebar__summary">${esc(productSummary)}</p>
          </div>
          ${docs.groups
            .map(
              (group) => `
            <div class="docs-group">
              <div class="docs-group__label">${esc(group.label)}</div>
              <ul class="docs-group__list">
                ${group.pages
                  .map((item) => {
                    const active = item.slug === page.slug;
                    return `<li><a href="/docs/${esc(product.id)}/${esc(item.slug)}" class="docs-nav-item${active ? ' is-active' : ''}" data-doc-page="${esc(item.slug)}"${active ? ' aria-current="page"' : ''}>${esc(item.title)}</a></li>`;
                  })
                  .join('')}
              </ul>
            </div>`,
            )
            .join('')}
        </aside>

        <main class="docs-main">
          <article class="docs-article">
            <nav class="docs-breadcrumb" aria-label="Breadcrumb">
              <a href="/" data-nav-home>enolalab</a>
              <span aria-hidden="true">/</span>
              <a href="/docs/${esc(product.id)}" data-doc-page="${esc(allPages[0].slug)}">${esc(product.name)}</a>
              <span aria-hidden="true">/</span>
              <span>${esc(page.title)}</span>
            </nav>

            <header class="docs-article__head">
              <h1 class="docs-article__title">${esc(page.title)}</h1>
              <p class="docs-article__lead">${formatInline(page.lead)}</p>
              <div class="product-stack" aria-label="Technology stack">
                ${product.techStack.map((tech) => `<span class="product-stack__item">${esc(tech)}</span>`).join('')}
              </div>
            </header>

            <div class="docs-article__body">
              ${page.blocks.map((block, index) => renderBlock(block, index, copy.copy)).join('')}
            </div>

            <nav class="docs-pager" aria-label="Page navigation">
              ${
                prevPage
                  ? `<a href="/docs/${esc(product.id)}/${esc(prevPage.slug)}" class="docs-pager__card" data-doc-page="${esc(prevPage.slug)}">
                      <span class="docs-pager__label">${esc(copy.prev)}</span>
                      <span class="docs-pager__title">${esc(prevPage.title)}</span>
                    </a>`
                  : '<span></span>'
              }
              ${
                nextPage
                  ? `<a href="/docs/${esc(product.id)}/${esc(nextPage.slug)}" class="docs-pager__card docs-pager__card--next" data-doc-page="${esc(nextPage.slug)}">
                      <span class="docs-pager__label">${esc(copy.next)}</span>
                      <span class="docs-pager__title">${esc(nextPage.title)}</span>
                    </a>`
                  : ''
              }
            </nav>
          </article>
        </main>

        <aside class="docs-toc" aria-label="${esc(copy.onThisPage)}">
          <div class="docs-toc__sticky">
            <span class="docs-toc__label">${esc(copy.onThisPage)}</span>
            ${
              headings.length > 0
                ? `<ul class="docs-toc__list">
                    ${headings.map((heading) => `<li><a href="#${esc(heading.id)}" class="docs-toc__link">${esc(heading.text)}</a></li>`).join('')}
                  </ul>`
                : `<p class="docs-toc__empty">${esc(copy.noSections)}</p>`
            }
          </div>
        </aside>
      </div>

      <footer class="footer">
        <div class="container footer__inner">
          <div class="footer__brand-group">
            <img class="footer__logo" src="/logo.png" alt="Enolalab logo" />
            <div class="footer__meta">
              <span class="footer__wordmark">enolalab</span>
              <span class="footer__tag">${esc(copy.footerTag)}</span>
            </div>
          </div>
          <div class="docs-footer__links">
            <a href="/" class="footer__link" data-nav-home>${esc(copy.backToCatalogue)}</a>
            <a ${externalLinkAttributes(product.repoUrl)} class="footer__link">GitHub</a>
          </div>
        </div>
      </footer>

      <div class="docs-modal" id="docs-search-modal" hidden role="dialog" aria-modal="true" aria-label="${esc(copy.searchInputPlaceholder(product.name))}">
        <div class="docs-modal__backdrop" data-search-close></div>
        <div class="docs-modal__panel">
          <div class="docs-modal__head">
            ${SEARCH_SVG}
            <input type="search" id="docs-search-input" class="docs-modal__input" placeholder="${esc(copy.searchInputPlaceholder(product.name))}" autocomplete="off" />
            <button type="button" class="docs-modal__esc" data-search-close>ESC</button>
          </div>
          <div class="docs-modal__results" id="docs-search-results"></div>
        </div>
      </div>
    </div>
  `;

  window.scrollTo({ top: 0 });

  app.querySelectorAll('[data-nav-home]').forEach((el) => {
    el.addEventListener('click', (event) => {
      event.preventDefault();
      navigate('home');
    });
  });

  app.querySelectorAll('[data-doc-page]').forEach((el) => {
    el.addEventListener('click', (event) => {
      event.preventDefault();
      const targetSlug = (el as HTMLElement).dataset.docPage;
      if (!targetSlug) return;
      navigate('docs', product.id, targetSlug);
    });
  });

  const sidebar = document.getElementById('docs-sidebar');
  const sidebarToggle = document.getElementById('docs-sidebar-toggle');
  sidebarToggle?.addEventListener('click', () => {
    const isOpen = sidebar?.classList.toggle('is-open') ?? false;
    sidebarToggle.setAttribute('aria-expanded', String(isOpen));
  });

  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    toggleLang();
    renderDocs(app, registry, product.id, page.slug);
  });

  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    const updated: Theme = getTheme() === 'dark' ? 'light' : 'dark';
    setTheme(updated);
    renderDocs(app, registry, product.id, page.slug);
  });

  app.querySelectorAll<HTMLButtonElement>('[data-copy-target]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const targetId = btn.dataset.copyTarget;
      const codeEl = targetId ? document.getElementById(targetId) : null;
      if (!codeEl) return;
      try {
        await navigator.clipboard.writeText(codeEl.textContent ?? '');
        btn.innerHTML = `${CHECK_SVG}<span>${esc(copy.copied)}</span>`;
        btn.classList.add('is-copied');
        window.setTimeout(() => {
          btn.innerHTML = `${COPY_SVG}<span>${esc(copy.copy)}</span>`;
          btn.classList.remove('is-copied');
        }, 1600);
      } catch {
        // Clipboard unavailable in restricted context
      }
    });
  });

  const modal = document.getElementById('docs-search-modal');
  const searchInput = document.getElementById('docs-search-input') as HTMLInputElement | null;
  const searchResults = document.getElementById('docs-search-results');

  const renderResults = (query: string): void => {
    if (!searchResults) return;
    const q = query.trim().toLowerCase();
    const matches = q
      ? searchIndex.filter(
          (entry) =>
            entry.title.toLowerCase().includes(q)
            || (entry.section?.toLowerCase().includes(q) ?? false)
            || entry.snippet.toLowerCase().includes(q),
        )
      : searchIndex.filter((entry) => !entry.section);

    if (matches.length === 0) {
      searchResults.innerHTML = `<p class="docs-modal__empty">${esc(copy.searchEmpty(query))}</p>`;
      return;
    }

    searchResults.innerHTML = matches
      .slice(0, 12)
      .map(
        (entry) => `
        <button type="button" class="docs-modal__item" data-search-slug="${esc(entry.slug)}">
          <span class="docs-modal__item-title">${esc(entry.section ? `${entry.title} — ${entry.section}` : entry.title)}</span>
          <span class="docs-modal__item-sub">${esc(entry.snippet)}</span>
        </button>`,
      )
      .join('');

    searchResults.querySelectorAll<HTMLButtonElement>('[data-search-slug]').forEach((item) => {
      item.addEventListener('click', () => {
        const slug = item.dataset.searchSlug;
        if (!slug) return;
        closeSearch();
        navigate('docs', product.id, slug);
      });
    });
  };

  const openSearch = (): void => {
    if (!modal || !searchInput) return;
    modal.hidden = false;
    searchInput.value = '';
    renderResults('');
    searchInput.focus();
  };

  const closeSearch = (): void => {
    if (!modal) return;
    modal.hidden = true;
  };

  document.getElementById('docs-search-open')?.addEventListener('click', openSearch);
  modal?.querySelectorAll('[data-search-close]').forEach((el) => el.addEventListener('click', closeSearch));
  searchInput?.addEventListener('input', () => renderResults(searchInput.value));

  if (!searchShortcutAttached) {
    window.addEventListener('keydown', (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        const openBtn = document.getElementById('docs-search-open');
        if (!openBtn) return;
        event.preventDefault();
        openBtn.click();
      } else if (event.key === 'Escape') {
        const activeModal = document.getElementById('docs-search-modal');
        if (activeModal && !activeModal.hidden) activeModal.hidden = true;
      }
    });
    searchShortcutAttached = true;
  }
}
