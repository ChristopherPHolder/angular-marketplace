// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('insurance/home')],
    data: { domainPermission: 'insurance.home.view' },
    loadChildren: () =>
      import('@marketplace/insurance/home/feature-shell').then((m) => m.routes),
  },
  {
    path: 'products',
    canMatch: [moduleGuard('insurance/products')],
    data: { domainPermission: 'insurance.products.view' },
    loadChildren: () =>
      import('@marketplace/insurance/products/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'quotes',
    canMatch: [moduleGuard('insurance/quotes')],
    data: { domainPermission: 'insurance.quotes.view' },
    loadChildren: () =>
      import('@marketplace/insurance/quotes/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'underwriting',
    canMatch: [moduleGuard('insurance/underwriting')],
    data: { domainPermission: 'insurance.underwriting.view' },
    loadChildren: () =>
      import('@marketplace/insurance/underwriting/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'claims-handling',
    canMatch: [moduleGuard('insurance/claims-handling')],
    data: { domainPermission: 'insurance.claims-handling.view' },
    loadChildren: () =>
      import('@marketplace/insurance/claims-handling/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'assessors',
    canMatch: [moduleGuard('insurance/assessors')],
    data: { domainPermission: 'insurance.assessors.view' },
    loadChildren: () =>
      import('@marketplace/insurance/assessors/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'premiums',
    canMatch: [moduleGuard('insurance/premiums')],
    data: { domainPermission: 'insurance.premiums.view' },
    loadChildren: () =>
      import('@marketplace/insurance/premiums/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'renewals-desk',
    canMatch: [moduleGuard('insurance/renewals-desk')],
    data: { domainPermission: 'insurance.renewals-desk.view' },
    loadChildren: () =>
      import('@marketplace/insurance/renewals-desk/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'insurer-partners',
    canMatch: [moduleGuard('insurance/insurer-partners')],
    data: { domainPermission: 'insurance.insurer-partners.view' },
    loadChildren: () =>
      import('@marketplace/insurance/insurer-partners/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'fraud-screening',
    canMatch: [moduleGuard('insurance/fraud-screening')],
    data: { domainPermission: 'insurance.fraud-screening.view' },
    loadChildren: () =>
      import('@marketplace/insurance/fraud-screening/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'certificates-of-cover',
    canMatch: [moduleGuard('insurance/certificates-of-cover')],
    data: { domainPermission: 'insurance.certificates-of-cover.view' },
    loadChildren: () =>
      import('@marketplace/insurance/certificates-of-cover/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'reserves',
    canMatch: [moduleGuard('insurance/reserves')],
    data: { domainPermission: 'insurance.reserves.view' },
    loadChildren: () =>
      import('@marketplace/insurance/reserves/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
