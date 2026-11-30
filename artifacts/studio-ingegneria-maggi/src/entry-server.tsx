// Usato solo in fase di pubblicazione (scripts/prerender.mjs) per scrivere
// l'HTML già pronto di ogni pagina. Non viene caricato dai visitatori.
import { renderToString } from 'react-dom/server';
import App, { allRoutes, pageMeta, parseRoute, SITE_URL } from './App';

export { allRoutes, SITE_URL };

export function render(path: string) {
  const route = parseRoute(path);
  return { html: renderToString(<App path={path} />), meta: pageMeta(route), kind: route.kind };
}
