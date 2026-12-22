// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'history',
    canMatch: [moduleGuard('orders/history')],
    loadChildren: () =>
      import('@marketplace/orders/history/feature-shell').then((m) => m.routes),
  },
  {
    path: 'returns',
    canMatch: [moduleGuard('orders/returns')],
    loadChildren: () =>
      import('@marketplace/orders/returns/feature-shell').then((m) => m.routes),
  },
  {
    path: 'claims',
    canMatch: [moduleGuard('orders/claims')],
    loadChildren: () =>
      import('@marketplace/orders/claims/feature-shell').then((m) => m.routes),
  },
];
