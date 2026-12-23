// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('seller-success/home')],
    loadChildren: () =>
      import('@marketplace/seller-success/home/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'account-health',
    canMatch: [moduleGuard('seller-success/account-health')],
    loadChildren: () =>
      import('@marketplace/seller-success/account-health/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'service-levels',
    canMatch: [moduleGuard('seller-success/service-levels')],
    loadChildren: () =>
      import('@marketplace/seller-success/service-levels/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'policy-center',
    canMatch: [moduleGuard('seller-success/policy-center')],
    loadChildren: () =>
      import('@marketplace/seller-success/policy-center/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'verification',
    canMatch: [moduleGuard('seller-success/verification')],
    loadChildren: () =>
      import('@marketplace/seller-success/verification/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'permits',
    canMatch: [moduleGuard('seller-success/permits')],
    loadChildren: () =>
      import('@marketplace/seller-success/permits/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'listing-quality',
    canMatch: [moduleGuard('seller-success/listing-quality')],
    loadChildren: () =>
      import('@marketplace/seller-success/listing-quality/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'growth-advisor',
    canMatch: [moduleGuard('seller-success/growth-advisor')],
    loadChildren: () =>
      import('@marketplace/seller-success/growth-advisor/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'academy',
    canMatch: [moduleGuard('seller-success/academy')],
    loadChildren: () =>
      import('@marketplace/seller-success/academy/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'holidays',
    canMatch: [moduleGuard('seller-success/holidays')],
    loadChildren: () =>
      import('@marketplace/seller-success/holidays/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'seller-support',
    canMatch: [moduleGuard('seller-success/seller-support')],
    loadChildren: () =>
      import('@marketplace/seller-success/seller-support/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'fee-estimator',
    canMatch: [moduleGuard('seller-success/fee-estimator')],
    loadChildren: () =>
      import('@marketplace/seller-success/fee-estimator/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
