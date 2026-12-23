// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('developers/home')],
    loadChildren: () =>
      import('@marketplace/developers/home/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'docs',
    canMatch: [moduleGuard('developers/docs')],
    loadChildren: () =>
      import('@marketplace/developers/docs/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'api-explorer',
    canMatch: [moduleGuard('developers/api-explorer')],
    loadChildren: () =>
      import('@marketplace/developers/api-explorer/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'api-keys',
    canMatch: [moduleGuard('developers/api-keys')],
    loadChildren: () =>
      import('@marketplace/developers/api-keys/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'webhooks',
    canMatch: [moduleGuard('developers/webhooks')],
    loadChildren: () =>
      import('@marketplace/developers/webhooks/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'request-log',
    canMatch: [moduleGuard('developers/request-log')],
    loadChildren: () =>
      import('@marketplace/developers/request-log/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'my-apps',
    canMatch: [moduleGuard('developers/my-apps')],
    loadChildren: () =>
      import('@marketplace/developers/my-apps/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'app-store',
    canMatch: [moduleGuard('developers/app-store')],
    loadChildren: () =>
      import('@marketplace/developers/app-store/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'installed-apps',
    canMatch: [moduleGuard('developers/installed-apps')],
    loadChildren: () =>
      import('@marketplace/developers/installed-apps/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'app-review',
    canMatch: [moduleGuard('developers/app-review')],
    data: { domainPermission: 'developers.app-review.view' },
    loadChildren: () =>
      import('@marketplace/developers/app-review/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'sandbox',
    canMatch: [moduleGuard('developers/sandbox')],
    loadChildren: () =>
      import('@marketplace/developers/sandbox/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'widgets-for-websites',
    canMatch: [moduleGuard('developers/widgets-for-websites')],
    loadChildren: () =>
      import('@marketplace/developers/widgets-for-websites/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
