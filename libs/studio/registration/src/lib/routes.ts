// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';

export const domains: Routes = [
  {
    path: 'markets',
    data: { domainPermission: 'studio.markets.view' },
    loadChildren: () =>
      import('@marketplace/studio/markets/feature-shell').then((m) => m.routes),
  },
  {
    path: 'themes',
    data: { domainPermission: 'studio.themes.view' },
    loadChildren: () =>
      import('@marketplace/studio/themes/feature-shell').then((m) => m.routes),
  },
  {
    path: 'layouts',
    data: { domainPermission: 'studio.layouts.view' },
    loadChildren: () =>
      import('@marketplace/studio/layouts/feature-shell').then((m) => m.routes),
  },
  {
    path: 'widget-library',
    data: { domainPermission: 'studio.widget-library.view' },
    loadChildren: () =>
      import('@marketplace/studio/widget-library/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'catalog',
    data: { domainPermission: 'studio.catalog.view' },
    loadChildren: () =>
      import('@marketplace/studio/catalog/feature-shell').then((m) => m.routes),
  },
  {
    path: 'navigation',
    data: { domainPermission: 'studio.navigation.view' },
    loadChildren: () =>
      import('@marketplace/studio/navigation/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'texts',
    data: { domainPermission: 'studio.texts.view' },
    loadChildren: () =>
      import('@marketplace/studio/texts/feature-shell').then((m) => m.routes),
  },
  {
    path: 'broadcasts',
    data: { domainPermission: 'studio.broadcasts.view' },
    loadChildren: () =>
      import('@marketplace/studio/broadcasts/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'notification-rules',
    data: { domainPermission: 'studio.notification-rules.view' },
    loadChildren: () =>
      import('@marketplace/studio/notification-rules/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'audience-rules',
    data: { domainPermission: 'studio.audience-rules.view' },
    loadChildren: () =>
      import('@marketplace/studio/audience-rules/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'experiments',
    data: { domainPermission: 'studio.experiments.view' },
    loadChildren: () =>
      import('@marketplace/studio/experiments/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'selling-rules',
    data: { domainPermission: 'studio.selling-rules.view' },
    loadChildren: () =>
      import('@marketplace/studio/selling-rules/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'search-tuning',
    data: { domainPermission: 'studio.search-tuning.view' },
    loadChildren: () =>
      import('@marketplace/studio/search-tuning/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'publishing',
    data: { domainPermission: 'studio.publishing.view' },
    loadChildren: () =>
      import('@marketplace/studio/publishing/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'sources',
    data: { domainPermission: 'studio.sources.view' },
    loadChildren: () =>
      import('@marketplace/studio/sources/feature-shell').then((m) => m.routes),
  },
  {
    path: 'imports',
    data: { domainPermission: 'studio.imports.view' },
    loadChildren: () =>
      import('@marketplace/studio/imports/feature-shell').then((m) => m.routes),
  },
  {
    path: 'modules',
    data: { domainPermission: 'studio.modules.view' },
    loadChildren: () =>
      import('@marketplace/studio/modules/feature-shell').then((m) => m.routes),
  },
  {
    path: 'legal',
    data: { domainPermission: 'studio.legal.view' },
    loadChildren: () =>
      import('@marketplace/studio/legal/feature-shell').then((m) => m.routes),
  },
  {
    path: 'web-addresses',
    data: { domainPermission: 'studio.web-addresses.view' },
    loadChildren: () =>
      import('@marketplace/studio/web-addresses/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'presets',
    data: { domainPermission: 'studio.presets.view' },
    loadChildren: () =>
      import('@marketplace/studio/presets/feature-shell').then((m) => m.routes),
  },
  {
    path: 'interactions',
    data: { domainPermission: 'studio.interactions.view' },
    loadChildren: () =>
      import('@marketplace/studio/interactions/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
