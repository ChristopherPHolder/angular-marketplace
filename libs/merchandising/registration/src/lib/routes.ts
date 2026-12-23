// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('merchandising/home')],
    data: { domainPermission: 'merchandising.home.view' },
    loadChildren: () =>
      import('@marketplace/merchandising/home/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'category-curation',
    canMatch: [moduleGuard('merchandising/category-curation')],
    data: { domainPermission: 'merchandising.category-curation.view' },
    loadChildren: () =>
      import('@marketplace/merchandising/category-curation/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'ranking-rules',
    canMatch: [moduleGuard('merchandising/ranking-rules')],
    data: { domainPermission: 'merchandising.ranking-rules.view' },
    loadChildren: () =>
      import('@marketplace/merchandising/ranking-rules/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'synonyms',
    canMatch: [moduleGuard('merchandising/synonyms')],
    data: { domainPermission: 'merchandising.synonyms.view' },
    loadChildren: () =>
      import('@marketplace/merchandising/synonyms/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'collections-planning',
    canMatch: [moduleGuard('merchandising/collections-planning')],
    data: { domainPermission: 'merchandising.collections-planning.view' },
    loadChildren: () =>
      import(
        '@marketplace/merchandising/collections-planning/feature-shell'
      ).then((m) => m.routes),
  },
  {
    path: 'assortment',
    canMatch: [moduleGuard('merchandising/assortment')],
    data: { domainPermission: 'merchandising.assortment.view' },
    loadChildren: () =>
      import('@marketplace/merchandising/assortment/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'visual',
    canMatch: [moduleGuard('merchandising/visual')],
    data: { domainPermission: 'merchandising.visual.view' },
    loadChildren: () =>
      import('@marketplace/merchandising/visual/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'slots',
    canMatch: [moduleGuard('merchandising/slots')],
    data: { domainPermission: 'merchandising.slots.view' },
    loadChildren: () =>
      import('@marketplace/merchandising/slots/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'cross-sell',
    canMatch: [moduleGuard('merchandising/cross-sell')],
    data: { domainPermission: 'merchandising.cross-sell.view' },
    loadChildren: () =>
      import('@marketplace/merchandising/cross-sell/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'labels-badges',
    canMatch: [moduleGuard('merchandising/labels-badges')],
    data: { domainPermission: 'merchandising.labels-badges.view' },
    loadChildren: () =>
      import('@marketplace/merchandising/labels-badges/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'brand-stores',
    canMatch: [moduleGuard('merchandising/brand-stores')],
    data: { domainPermission: 'merchandising.brand-stores.view' },
    loadChildren: () =>
      import('@marketplace/merchandising/brand-stores/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'launch-control',
    canMatch: [moduleGuard('merchandising/launch-control')],
    data: { domainPermission: 'merchandising.launch-control.view' },
    loadChildren: () =>
      import('@marketplace/merchandising/launch-control/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
