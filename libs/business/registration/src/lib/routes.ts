// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'today',
    canMatch: [moduleGuard('business/today')],
    loadChildren: () =>
      import('@marketplace/business/today/feature-shell').then((m) => m.routes),
  },
  {
    path: 'requisitions',
    canMatch: [moduleGuard('business/requisitions')],
    loadChildren: () =>
      import('@marketplace/business/requisitions/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'approvals',
    canMatch: [moduleGuard('business/approvals')],
    loadChildren: () =>
      import('@marketplace/business/approvals/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'team-budgets',
    canMatch: [moduleGuard('business/team-budgets')],
    loadChildren: () =>
      import('@marketplace/business/team-budgets/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'order-lists',
    canMatch: [moduleGuard('business/order-lists')],
    loadChildren: () =>
      import('@marketplace/business/order-lists/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'quick-order',
    canMatch: [moduleGuard('business/quick-order')],
    loadChildren: () =>
      import('@marketplace/business/quick-order/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'agreed-prices',
    canMatch: [moduleGuard('business/agreed-prices')],
    loadChildren: () =>
      import('@marketplace/business/agreed-prices/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'cost-centers',
    canMatch: [moduleGuard('business/cost-centers')],
    loadChildren: () =>
      import('@marketplace/business/cost-centers/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'spending',
    canMatch: [moduleGuard('business/spending')],
    loadChildren: () =>
      import('@marketplace/business/spending/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
