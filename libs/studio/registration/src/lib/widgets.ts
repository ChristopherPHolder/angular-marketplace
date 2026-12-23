// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'markets/market-switcher': () =>
    import('@marketplace/studio/markets/widget-market-switcher').then(
      (m) => m.MarketSwitcherWidget,
    ),
  'themes/theme-preview': () =>
    import('@marketplace/studio/themes/widget-theme-preview').then(
      (m) => m.ThemePreviewWidget,
    ),
  'layouts/layout-preview': () =>
    import('@marketplace/studio/layouts/widget-layout-preview').then(
      (m) => m.LayoutPreviewWidget,
    ),
  'layouts/screen-size-preview': () =>
    import('@marketplace/studio/layouts/widget-screen-size-preview').then(
      (m) => m.ScreenSizePreviewWidget,
    ),
  'widget-library/widget-picker': () =>
    import('@marketplace/studio/widget-library/widget-widget-picker').then(
      (m) => m.WidgetPickerWidget,
    ),
  'catalog/kind-preview': () =>
    import('@marketplace/studio/catalog/widget-kind-preview').then(
      (m) => m.KindPreviewWidget,
    ),
  'catalog/listing-page-preview': () =>
    import('@marketplace/studio/catalog/widget-listing-page-preview').then(
      (m) => m.ListingPagePreviewWidget,
    ),
  'catalog/thing-preview': () =>
    import('@marketplace/studio/catalog/widget-thing-preview').then(
      (m) => m.ThingPreviewWidget,
    ),
  'catalog/catalog-gaps': () =>
    import('@marketplace/studio/catalog/widget-catalog-gaps').then(
      (m) => m.CatalogGapsWidget,
    ),
  'texts/missing-translations': () =>
    import('@marketplace/studio/texts/widget-missing-translations').then(
      (m) => m.MissingTranslationsWidget,
    ),
  'broadcasts/broadcast-status': preset('records/explorer/record-list', {
    kind: 'notification',
    title: 'Latest broadcasts',
    empty: 'Nothing was sent yet',
    as: 'grid',
    sort: '-sentAt',
    filters: [],
    whenEmpty: 'say',
  }),
  'experiments/experiment-result': () =>
    import('@marketplace/studio/experiments/widget-experiment-result').then(
      (m) => m.ExperimentResultWidget,
    ),
  'selling-rules/kinds-and-ways': () =>
    import('@marketplace/studio/selling-rules/widget-kinds-and-ways').then(
      (m) => m.KindsAndWaysWidget,
    ),
  'selling-rules/fee-calculator': () =>
    import('@marketplace/studio/selling-rules/widget-fee-calculator').then(
      (m) => m.FeeCalculatorWidget,
    ),
  'selling-rules/checkout-preview': () =>
    import('@marketplace/studio/selling-rules/widget-checkout-preview').then(
      (m) => m.CheckoutPreviewWidget,
    ),
  'search-tuning/ranking-preview': () =>
    import('@marketplace/studio/search-tuning/widget-ranking-preview').then(
      (m) => m.RankingPreviewWidget,
    ),
  'publishing/unpublished-changes': () =>
    import('@marketplace/studio/publishing/widget-unpublished-changes').then(
      (m) => m.UnpublishedChangesWidget,
    ),
  'sources/source-health': preset('records/explorer/record-list', {
    kind: 'source-connection',
    title: 'Sources',
    empty: 'No source is connected',
    as: 'grid',
    filters: [],
    link: 'studio/sources/source-choice',
    whenEmpty: 'say',
  }),
  'imports/import-status': preset('records/explorer/record-list', {
    kind: 'source-connection',
    title: 'Latest imports',
    empty: 'Nothing was imported yet',
    as: 'grid',
    sort: '-lastRunAt',
    filters: [],
    link: 'studio/imports/import-run',
    whenEmpty: 'say',
  }),
  'modules/module-status': () =>
    import('@marketplace/studio/modules/widget-module-status').then(
      (m) => m.ModuleStatusWidget,
    ),
  'presets/preset-preview': () =>
    import('@marketplace/studio/presets/widget-preset-preview').then(
      (m) => m.PresetPreviewWidget,
    ),
  'interactions/interaction-preview': () =>
    import('@marketplace/studio/interactions/widget-interaction-preview').then(
      (m) => m.InteractionPreviewWidget,
    ),
};
