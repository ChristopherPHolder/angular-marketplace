// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('catalog-ops/home')],
    data: { domainPermission: 'catalog-ops.home.view' },
    loadChildren: () =>
      import('@marketplace/catalog-ops/home/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'feeds',
    canMatch: [moduleGuard('catalog-ops/feeds')],
    data: { domainPermission: 'catalog-ops.feeds.view' },
    loadChildren: () =>
      import('@marketplace/catalog-ops/feeds/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'matching',
    canMatch: [moduleGuard('catalog-ops/matching')],
    data: { domainPermission: 'catalog-ops.matching.view' },
    loadChildren: () =>
      import('@marketplace/catalog-ops/matching/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'offers',
    canMatch: [moduleGuard('catalog-ops/offers')],
    data: { domainPermission: 'catalog-ops.offers.view' },
    loadChildren: () =>
      import('@marketplace/catalog-ops/offers/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'variants',
    canMatch: [moduleGuard('catalog-ops/variants')],
    data: { domainPermission: 'catalog-ops.variants.view' },
    loadChildren: () =>
      import('@marketplace/catalog-ops/variants/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'attribute-mapping',
    canMatch: [moduleGuard('catalog-ops/attribute-mapping')],
    data: { domainPermission: 'catalog-ops.attribute-mapping.view' },
    loadChildren: () =>
      import('@marketplace/catalog-ops/attribute-mapping/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'media-intake',
    canMatch: [moduleGuard('catalog-ops/media-intake')],
    data: { domainPermission: 'catalog-ops.media-intake.view' },
    loadChildren: () =>
      import('@marketplace/catalog-ops/media-intake/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'content-enrichment',
    canMatch: [moduleGuard('catalog-ops/content-enrichment')],
    data: { domainPermission: 'catalog-ops.content-enrichment.view' },
    loadChildren: () =>
      import('@marketplace/catalog-ops/content-enrichment/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'identifiers',
    canMatch: [moduleGuard('catalog-ops/identifiers')],
    data: { domainPermission: 'catalog-ops.identifiers.view' },
    loadChildren: () =>
      import('@marketplace/catalog-ops/identifiers/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'brand-registry',
    canMatch: [moduleGuard('catalog-ops/brand-registry')],
    data: { domainPermission: 'catalog-ops.brand-registry.view' },
    loadChildren: () =>
      import('@marketplace/catalog-ops/brand-registry/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'lifecycle',
    canMatch: [moduleGuard('catalog-ops/lifecycle')],
    data: { domainPermission: 'catalog-ops.lifecycle.view' },
    loadChildren: () =>
      import('@marketplace/catalog-ops/lifecycle/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'validation-rules',
    canMatch: [moduleGuard('catalog-ops/validation-rules')],
    data: { domainPermission: 'catalog-ops.validation-rules.view' },
    loadChildren: () =>
      import('@marketplace/catalog-ops/validation-rules/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
