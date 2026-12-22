// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';

export const domains: Routes = [
  {
    path: 'themes',
    data: { domainPermission: 'studio.themes.view' },
    loadChildren: () =>
      import('@marketplace/studio/themes/feature-shell').then((m) => m.routes),
  },
  {
    path: 'layouts',
    data: { domainPermission: 'studio.layouts.view' },
    loadChildren: () =>
      import('@marketplace/studio/layouts/feature-shell').then((m) => m.routes),
  },
  {
    path: 'widget-library',
    data: { domainPermission: 'studio.widget-library.view' },
    loadChildren: () =>
      import('@marketplace/studio/widget-library/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'modules',
    data: { domainPermission: 'studio.modules.view' },
    loadChildren: () =>
      import('@marketplace/studio/modules/feature-shell').then((m) => m.routes),
  },
];
