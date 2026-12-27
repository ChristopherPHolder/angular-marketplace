import contract from '@angular/core/event-dispatch-contract.min.js?raw';
import {
  AngularAppEngine,
  ɵsetAngularAppEngineManifest,
  ɵsetAngularAppManifest,
} from '@angular/ssr';
import { env } from 'cloudflare:workers';

/**
 * `@angular/ssr` reads two manifests that the Angular CLI writes next to a
 * Node server, and `ngp` with its `ssr` option. Here nobody does, because the
 * plugin of Cloudflare builds the Worker. The page Angular draws into is the
 * one the browser build made, and comes from the static assets.
 */
const page = async () => {
  // Only the path counts. The dev server of Vite answers no host it doesn't know.
  const answer = await env.ASSETS.fetch('http://localhost/index.html');
  if (!answer.ok) throw new Error(`index.html: ${answer.status}`);
  return answer.text();
};

/** Queues what somebody clicks before the page works. Right after `<body>`. */
const withEventReplay = (html: string) =>
  html.replace(
    /<body\b[^>]*>/i,
    (body) =>
      `${body}<script type="text/javascript" id="ng-event-dispatch-contract">${contract}</script>`,
  );

ɵsetAngularAppManifest({
  baseHref: '/',
  bootstrap: () => import('../main.server').then((m) => m.default),
  assets: {
    'index.server.html': {
      size: 0,
      hash: '',
      text: async () => withEventReplay(await page()),
    },
    'index.csr.html': { size: 0, hash: '', text: page },
  },
} as Parameters<typeof ɵsetAngularAppManifest>[0]);

ɵsetAngularAppEngineManifest({
  basePath: '/',
  allowedHosts: [],
  supportedLocales: { 'en-US': '' },
  entryPoints: { '': () => import('./main-server') },
} as Parameters<typeof ɵsetAngularAppEngineManifest>[0]);

const hosts = (env.NG_ALLOWED_HOSTS ?? 'localhost')
  .split(',')
  .map((host) => host.trim())
  .filter(Boolean);

/** Draws pages. One for as long as the Worker is loaded. */
export const angular = new AngularAppEngine({ allowedHosts: hosts });
