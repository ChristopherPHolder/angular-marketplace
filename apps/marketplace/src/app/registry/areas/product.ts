// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'records',
    canMatch: [moduleGuard('product/records')],
    loadChildren: () =>
      import('@marketplace/product/records/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'checklists',
    canMatch: [moduleGuard('product/checklists')],
    loadChildren: () =>
      import('@marketplace/product/checklists/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'compatibility',
    canMatch: [moduleGuard('product/compatibility')],
    loadChildren: () =>
      import('@marketplace/product/compatibility/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
