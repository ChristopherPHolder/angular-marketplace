// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('cross-border/home')],
    data: { domainPermission: 'cross-border.home.view' },
    loadChildren: () =>
      import('@marketplace/cross-border/home/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'duties',
    canMatch: [moduleGuard('cross-border/duties')],
    data: { domainPermission: 'cross-border.duties.view' },
    loadChildren: () =>
      import('@marketplace/cross-border/duties/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'commodity-codes',
    canMatch: [moduleGuard('cross-border/commodity-codes')],
    data: { domainPermission: 'cross-border.commodity-codes.view' },
    loadChildren: () =>
      import('@marketplace/cross-border/commodity-codes/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'restrictions',
    canMatch: [moduleGuard('cross-border/restrictions')],
    data: { domainPermission: 'cross-border.restrictions.view' },
    loadChildren: () =>
      import('@marketplace/cross-border/restrictions/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'import-taxes',
    canMatch: [moduleGuard('cross-border/import-taxes')],
    data: { domainPermission: 'cross-border.import-taxes.view' },
    loadChildren: () =>
      import('@marketplace/cross-border/import-taxes/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'translations',
    canMatch: [moduleGuard('cross-border/translations')],
    data: { domainPermission: 'cross-border.translations.view' },
    loadChildren: () =>
      import('@marketplace/cross-border/translations/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'local-payments',
    canMatch: [moduleGuard('cross-border/local-payments')],
    data: { domainPermission: 'cross-border.local-payments.view' },
    loadChildren: () =>
      import('@marketplace/cross-border/local-payments/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'brokers',
    canMatch: [moduleGuard('cross-border/brokers')],
    data: { domainPermission: 'cross-border.brokers.view' },
    loadChildren: () =>
      import('@marketplace/cross-border/brokers/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'trade-agreements',
    canMatch: [moduleGuard('cross-border/trade-agreements')],
    data: { domainPermission: 'cross-border.trade-agreements.view' },
    loadChildren: () =>
      import('@marketplace/cross-border/trade-agreements/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'sizing-localization',
    canMatch: [moduleGuard('cross-border/sizing-localization')],
    data: { domainPermission: 'cross-border.sizing-localization.view' },
    loadChildren: () =>
      import(
        '@marketplace/cross-border/sizing-localization/feature-shell'
      ).then((m) => m.routes),
  },
  {
    path: 'local-rules',
    canMatch: [moduleGuard('cross-border/local-rules')],
    data: { domainPermission: 'cross-border.local-rules.view' },
    loadChildren: () =>
      import('@marketplace/cross-border/local-rules/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'exchange-risk',
    canMatch: [moduleGuard('cross-border/exchange-risk')],
    data: { domainPermission: 'cross-border.exchange-risk.view' },
    loadChildren: () =>
      import('@marketplace/cross-border/exchange-risk/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
