// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';

export const domains: Routes = [
  {
    path: 'themes',
    data: { domainPermission: 'studio.themes.view' },
    loadChildren: () =>
      import('@marketplace/studio/themes/feature-shell').then((m) => m.routes),
  },
];
