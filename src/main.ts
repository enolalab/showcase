// ===== Enolalab Showcase — Entry Point =====
import './styles/index.css';
import { loadRegistry } from './data';
import { registerRoute, registerProjectRoute, registerDocsRoute, initRouter } from './router';
import { renderHome } from './pages/home';
import { renderDocs } from './pages/docs';
import { redirectToProductDocs } from './pages/viewer';
import { initTheme } from './theme';
import { initLang } from './i18n';

async function bootstrap(): Promise<void> {
  const app = document.getElementById('app');
  if (!app) return;

  // Initialize theme and language from localStorage
  initTheme();
  initLang();

  const data = await loadRegistry();

  registerRoute('home', () => {
    document.title = 'Enolalab | Products';
    renderHome(app, data);
  });
  registerDocsRoute((productId, pageSlug) => {
    renderDocs(app, data, productId, pageSlug);
  });
  registerProjectRoute((productId) => {
    redirectToProductDocs(data, productId);
  });

  initRouter();
}

bootstrap();
