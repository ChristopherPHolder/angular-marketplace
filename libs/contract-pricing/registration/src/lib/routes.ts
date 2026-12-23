// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('contract-pricing/home')],
    data: { domainPermission: 'contract-pricing.home.view' },
    loadChildren: () =>
      import('@marketplace/contract-pricing/home/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'tiers',
    canMatch: [moduleGuard('contract-pricing/tiers')],
    data: { domainPermission: 'contract-pricing.tiers.view' },
    loadChildren: () =>
      import('@marketplace/contract-pricing/tiers/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'customer-prices',
    canMatch: [moduleGuard('contract-pricing/customer-prices')],
    data: { domainPermission: 'contract-pricing.customer-prices.view' },
    loadChildren: () =>
      import(
        '@marketplace/contract-pricing/customer-prices/feature-shell'
      ).then((m) => m.routes),
  },
  {
    path: 'catalogs',
    canMatch: [moduleGuard('contract-pricing/catalogs')],
    data: { domainPermission: 'contract-pricing.catalogs.view' },
    loadChildren: () =>
      import('@marketplace/contract-pricing/catalogs/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'discount-agreements',
    canMatch: [moduleGuard('contract-pricing/discount-agreements')],
    data: { domainPermission: 'contract-pricing.discount-agreements.view' },
    loadChildren: () =>
      import(
        '@marketplace/contract-pricing/discount-agreements/feature-shell'
      ).then((m) => m.routes),
  },
  {
    path: 'rebates',
    canMatch: [moduleGuard('contract-pricing/rebates')],
    data: { domainPermission: 'contract-pricing.rebates.view' },
    loadChildren: () =>
      import('@marketplace/contract-pricing/rebates/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'price-floors',
    canMatch: [moduleGuard('contract-pricing/price-floors')],
    data: { domainPermission: 'contract-pricing.price-floors.view' },
    loadChildren: () =>
      import('@marketplace/contract-pricing/price-floors/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'price-changes',
    canMatch: [moduleGuard('contract-pricing/price-changes')],
    data: { domainPermission: 'contract-pricing.price-changes.view' },
    loadChildren: () =>
      import('@marketplace/contract-pricing/price-changes/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'currencies',
    canMatch: [moduleGuard('contract-pricing/currencies')],
    data: { domainPermission: 'contract-pricing.currencies.view' },
    loadChildren: () =>
      import('@marketplace/contract-pricing/currencies/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'cost-inputs',
    canMatch: [moduleGuard('contract-pricing/cost-inputs')],
    data: { domainPermission: 'contract-pricing.cost-inputs.view' },
    loadChildren: () =>
      import('@marketplace/contract-pricing/cost-inputs/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'competitor-watch',
    canMatch: [moduleGuard('contract-pricing/competitor-watch')],
    data: { domainPermission: 'contract-pricing.competitor-watch.view' },
    loadChildren: () =>
      import(
        '@marketplace/contract-pricing/competitor-watch/feature-shell'
      ).then((m) => m.routes),
  },
  {
    path: 'promotion-budgets',
    canMatch: [moduleGuard('contract-pricing/promotion-budgets')],
    data: { domainPermission: 'contract-pricing.promotion-budgets.view' },
    loadChildren: () =>
      import(
        '@marketplace/contract-pricing/promotion-budgets/feature-shell'
      ).then((m) => m.routes),
  },
];
