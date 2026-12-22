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
];
