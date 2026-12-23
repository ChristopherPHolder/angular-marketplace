// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'today',
    canMatch: [moduleGuard('product-data/today')],
    data: { domainPermission: 'product-data.today.view' },
    loadChildren: () =>
      import('@marketplace/product-data/today/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'items',
    canMatch: [moduleGuard('product-data/items')],
    data: { domainPermission: 'product-data.items.view' },
    loadChildren: () =>
      import('@marketplace/product-data/items/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'missing-details',
    canMatch: [moduleGuard('product-data/missing-details')],
    data: { domainPermission: 'product-data.missing-details.view' },
    loadChildren: () =>
      import('@marketplace/product-data/missing-details/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'translations',
    canMatch: [moduleGuard('product-data/translations')],
    data: { domainPermission: 'product-data.translations.view' },
    loadChildren: () =>
      import('@marketplace/product-data/translations/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'pictures',
    canMatch: [moduleGuard('product-data/pictures')],
    data: { domainPermission: 'product-data.pictures.view' },
    loadChildren: () =>
      import('@marketplace/product-data/pictures/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'item-groups',
    canMatch: [moduleGuard('product-data/item-groups')],
    data: { domainPermission: 'product-data.item-groups.view' },
    loadChildren: () =>
      import('@marketplace/product-data/item-groups/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'related-items',
    canMatch: [moduleGuard('product-data/related-items')],
    data: { domainPermission: 'product-data.related-items.view' },
    loadChildren: () =>
      import('@marketplace/product-data/related-items/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'approvals',
    canMatch: [moduleGuard('product-data/approvals')],
    data: { domainPermission: 'product-data.approvals.view' },
    loadChildren: () =>
      import('@marketplace/product-data/approvals/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'duplicates',
    canMatch: [moduleGuard('product-data/duplicates')],
    data: { domainPermission: 'product-data.duplicates.view' },
    loadChildren: () =>
      import('@marketplace/product-data/duplicates/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'outlets',
    canMatch: [moduleGuard('product-data/outlets')],
    data: { domainPermission: 'product-data.outlets.view' },
    loadChildren: () =>
      import('@marketplace/product-data/outlets/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
