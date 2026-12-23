// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const studioArea: AreaRegistration = {
  path: 'studio',
  isForStaff: true,
  domains: [
    'markets',
    'themes',
    'layouts',
    'widget-library',
    'catalog',
    'navigation',
    'texts',
    'notification-rules',
    'selling-rules',
    'publishing',
    'modules',
    'presets',
    'interactions',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'studio',
    {
      markets: ['market-switcher'],
      themes: ['theme-preview'],
      layouts: ['layout-preview', 'screen-size-preview'],
      'widget-library': ['widget-picker'],
      catalog: [
        'kind-preview',
        'listing-page-preview',
        'thing-preview',
        'catalog-gaps',
      ],
      texts: ['missing-translations'],
      'selling-rules': ['kinds-and-ways', 'fee-calculator', 'checkout-preview'],
      publishing: ['unpublished-changes'],
      modules: ['module-status'],
      presets: ['preset-preview'],
      interactions: ['interaction-preview'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [
    {
      name: 'widget.pick',
      module: 'studio/widget-library',
      permission: 'studio.widget-library.view',
      load: () =>
        import('@marketplace/studio/widget-library/widget-widget-picker').then(
          (m) => m.widgetPick,
        ),
    },
  ],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
