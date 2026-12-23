// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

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
  'broadcasts/broadcast-status': () =>
    import('@marketplace/studio/broadcasts/widget-broadcast-status').then(
      (m) => m.BroadcastStatusWidget,
    ),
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
  'sources/source-health': () =>
    import('@marketplace/studio/sources/widget-source-health').then(
      (m) => m.SourceHealthWidget,
    ),
  'imports/import-status': () =>
    import('@marketplace/studio/imports/widget-import-status').then(
      (m) => m.ImportStatusWidget,
    ),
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
