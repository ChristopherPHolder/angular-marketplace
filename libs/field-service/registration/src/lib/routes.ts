// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('field-service/home')],
    loadChildren: () =>
      import('@marketplace/field-service/home/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'dispatch',
    canMatch: [moduleGuard('field-service/dispatch')],
    loadChildren: () =>
      import('@marketplace/field-service/dispatch/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'technicians',
    canMatch: [moduleGuard('field-service/technicians')],
    loadChildren: () =>
      import('@marketplace/field-service/technicians/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'service-catalog',
    canMatch: [moduleGuard('field-service/service-catalog')],
    loadChildren: () =>
      import('@marketplace/field-service/service-catalog/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'site-surveys',
    canMatch: [moduleGuard('field-service/site-surveys')],
    loadChildren: () =>
      import('@marketplace/field-service/site-surveys/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'installation-jobs',
    canMatch: [moduleGuard('field-service/installation-jobs')],
    loadChildren: () =>
      import('@marketplace/field-service/installation-jobs/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'parts-on-van',
    canMatch: [moduleGuard('field-service/parts-on-van')],
    loadChildren: () =>
      import('@marketplace/field-service/parts-on-van/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'service-contracts',
    canMatch: [moduleGuard('field-service/service-contracts')],
    loadChildren: () =>
      import('@marketplace/field-service/service-contracts/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'quotes-on-site',
    canMatch: [moduleGuard('field-service/quotes-on-site')],
    loadChildren: () =>
      import('@marketplace/field-service/quotes-on-site/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'visit-payments',
    canMatch: [moduleGuard('field-service/visit-payments')],
    loadChildren: () =>
      import('@marketplace/field-service/visit-payments/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'customer-ratings',
    canMatch: [moduleGuard('field-service/customer-ratings')],
    loadChildren: () =>
      import('@marketplace/field-service/customer-ratings/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'remote-help',
    canMatch: [moduleGuard('field-service/remote-help')],
    loadChildren: () =>
      import('@marketplace/field-service/remote-help/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
