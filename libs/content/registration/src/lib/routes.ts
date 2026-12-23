// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'articles',
    canMatch: [moduleGuard('content/articles')],
    data: { domainPermission: 'content.articles.view' },
    loadChildren: () =>
      import('@marketplace/content/articles/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'page-builder',
    canMatch: [moduleGuard('content/page-builder')],
    data: { domainPermission: 'content.page-builder.view' },
    loadChildren: () =>
      import('@marketplace/content/page-builder/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'pages',
    canMatch: [moduleGuard('content/pages')],
    loadChildren: () =>
      import('@marketplace/content/pages/feature-shell').then((m) => m.routes),
  },
  {
    path: 'media',
    canMatch: [moduleGuard('content/media')],
    data: { domainPermission: 'content.media.view' },
    loadChildren: () =>
      import('@marketplace/content/media/feature-shell').then((m) => m.routes),
  },
];
