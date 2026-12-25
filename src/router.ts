// ===== Path-based SPA router =====
type RouteHandler = () => void;
type DynRouteHandler = (param: string, page?: string) => void;

const routes: Record<string, RouteHandler> = {};
let projectHandler: DynRouteHandler | null = null;
let docsHandler: DynRouteHandler | null = null;

export function registerRoute(path: string, handler: RouteHandler): void {
  routes[path] = handler;
}

export function registerProjectRoute(handler: DynRouteHandler): void {
  projectHandler = handler;
}

export function registerDocsRoute(handler: DynRouteHandler): void {
  docsHandler = handler;
}

export function navigate(path: string, param?: string, page?: string): void {
  let url: string;
  if (path === 'home') {
    url = '/';
  } else if (path === 'project' && param) {
    url = `/projects/${param}`;
  } else if (path === 'docs' && param) {
    url = page ? `/docs/${param}/${page}` : `/docs/${param}`;
  } else {
    url = `/${path}`;
  }
  history.pushState(null, '', url);
  handleRoute();
}

export interface ParsedRoute {
  route: string;
  param?: string;
  page?: string;
}

export function getCurrentRoute(pathname = window.location.pathname): ParsedRoute {
  const docsMatch = pathname.match(/^\/docs\/([^/]+)(?:\/([^/]+))?\/?$/);
  if (docsMatch) {
    return { route: 'docs', param: docsMatch[1], page: docsMatch[2] };
  }

  const projectMatch = pathname.match(/^\/projects\/([^/]+)\/?$/);
  if (projectMatch) {
    return { route: 'project', param: projectMatch[1] };
  }

  return { route: 'home' };
}

function handleRoute(): void {
  const { route, param, page } = getCurrentRoute();
  if (route === 'docs' && param && docsHandler) {
    docsHandler(param, page);
  } else if (route === 'project' && param && projectHandler) {
    projectHandler(param);
  } else {
    const handler = routes[route];
    if (handler) handler();
  }
}

export function initRouter(): void {
  window.addEventListener('popstate', handleRoute);
  handleRoute();
}
