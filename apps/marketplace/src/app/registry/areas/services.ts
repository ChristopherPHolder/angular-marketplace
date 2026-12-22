// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'finance',
    canMatch: [moduleGuard('services/finance')],
    loadChildren: () =>
      import('@marketplace/services/finance/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
