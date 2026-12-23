// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/batches-running': () =>
    import('@marketplace/catalog-ops/home/widget-batches-running').then(
      (m) => m.BatchesRunningWidget,
    ),
  'home/error-rate': () =>
    import('@marketplace/catalog-ops/home/widget-error-rate').then(
      (m) => m.ErrorRateWidget,
    ),
  'home/products-live': () =>
    import('@marketplace/catalog-ops/home/widget-products-live').then(
      (m) => m.ProductsLiveWidget,
    ),
  'feeds/stale-feeds': () =>
    import('@marketplace/catalog-ops/feeds/widget-stale-feeds').then(
      (m) => m.StaleFeedsWidget,
    ),
  'feeds/last-import': () =>
    import('@marketplace/catalog-ops/feeds/widget-last-import').then(
      (m) => m.LastImportWidget,
    ),
  'feeds/rows-rejected': () =>
    import('@marketplace/catalog-ops/feeds/widget-rows-rejected').then(
      (m) => m.RowsRejectedWidget,
    ),
  'matching/to-review': () =>
    import('@marketplace/catalog-ops/matching/widget-to-review').then(
      (m) => m.ToReviewWidget,
    ),
  'matching/confident-matches': () =>
    import('@marketplace/catalog-ops/matching/widget-confident-matches').then(
      (m) => m.ConfidentMatchesWidget,
    ),
  'matching/unmatched-offers': () =>
    import('@marketplace/catalog-ops/matching/widget-unmatched-offers').then(
      (m) => m.UnmatchedOffersWidget,
    ),
  'offers/winning-offers': () =>
    import('@marketplace/catalog-ops/offers/widget-winning-offers').then(
      (m) => m.WinningOffersWidget,
    ),
  'offers/out-of-stock-offers': () =>
    import('@marketplace/catalog-ops/offers/widget-out-of-stock-offers').then(
      (m) => m.OutOfStockOffersWidget,
    ),
  'offers/price-gaps': () =>
    import('@marketplace/catalog-ops/offers/widget-price-gaps').then(
      (m) => m.PriceGapsWidget,
    ),
  'variants/broken-families': () =>
    import('@marketplace/catalog-ops/variants/widget-broken-families').then(
      (m) => m.BrokenFamiliesWidget,
    ),
  'variants/missing-sizes': () =>
    import('@marketplace/catalog-ops/variants/widget-missing-sizes').then(
      (m) => m.MissingSizesWidget,
    ),
  'variants/merge-suggestions': () =>
    import('@marketplace/catalog-ops/variants/widget-merge-suggestions').then(
      (m) => m.MergeSuggestionsWidget,
    ),
  'attribute-mapping/unmapped-count': () =>
    import(
      '@marketplace/catalog-ops/attribute-mapping/widget-unmapped-count'
    ).then((m) => m.UnmappedCountWidget),
  'attribute-mapping/new-source-values': () =>
    import(
      '@marketplace/catalog-ops/attribute-mapping/widget-new-source-values'
    ).then((m) => m.NewSourceValuesWidget),
  'attribute-mapping/auto-mapped': () =>
    import(
      '@marketplace/catalog-ops/attribute-mapping/widget-auto-mapped'
    ).then((m) => m.AutoMappedWidget),
  'media-intake/missing-images': () =>
    import('@marketplace/catalog-ops/media-intake/widget-missing-images').then(
      (m) => m.MissingImagesWidget,
    ),
  'media-intake/low-resolution': () =>
    import('@marketplace/catalog-ops/media-intake/widget-low-resolution').then(
      (m) => m.LowResolutionWidget,
    ),
  'media-intake/background-problems': () =>
    import(
      '@marketplace/catalog-ops/media-intake/widget-background-problems'
    ).then((m) => m.BackgroundProblemsWidget),
  'content-enrichment/drafts-to-check': () =>
    import(
      '@marketplace/catalog-ops/content-enrichment/widget-drafts-to-check'
    ).then((m) => m.DraftsToCheckWidget),
  'content-enrichment/language-gaps': () =>
    import(
      '@marketplace/catalog-ops/content-enrichment/widget-language-gaps'
    ).then((m) => m.LanguageGapsWidget),
  'content-enrichment/lift-estimate': () =>
    import(
      '@marketplace/catalog-ops/content-enrichment/widget-lift-estimate'
    ).then((m) => m.LiftEstimateWidget),
  'identifiers/duplicates-found': () =>
    import('@marketplace/catalog-ops/identifiers/widget-duplicates-found').then(
      (m) => m.DuplicatesFoundWidget,
    ),
  'identifiers/invalid-codes': () =>
    import('@marketplace/catalog-ops/identifiers/widget-invalid-codes').then(
      (m) => m.InvalidCodesWidget,
    ),
  'identifiers/free-numbers': () =>
    import('@marketplace/catalog-ops/identifiers/widget-free-numbers').then(
      (m) => m.FreeNumbersWidget,
    ),
  'brand-registry/my-brands': () =>
    import('@marketplace/catalog-ops/brand-registry/widget-my-brands').then(
      (m) => m.MyBrandsWidget,
    ),
  'brand-registry/unauthorised-sellers': () =>
    import(
      '@marketplace/catalog-ops/brand-registry/widget-unauthorised-sellers'
    ).then((m) => m.UnauthorisedSellersWidget),
  'brand-registry/claim-status': () =>
    import('@marketplace/catalog-ops/brand-registry/widget-claim-status').then(
      (m) => m.ClaimStatusWidget,
    ),
  'lifecycle/ending-soon': () =>
    import('@marketplace/catalog-ops/lifecycle/widget-ending-soon').then(
      (m) => m.EndingSoonWidget,
    ),
  'lifecycle/stock-of-retiring': () =>
    import('@marketplace/catalog-ops/lifecycle/widget-stock-of-retiring').then(
      (m) => m.StockOfRetiringWidget,
    ),
  'lifecycle/successor-gaps': () =>
    import('@marketplace/catalog-ops/lifecycle/widget-successor-gaps').then(
      (m) => m.SuccessorGapsWidget,
    ),
  'validation-rules/noisiest-rule': () =>
    import(
      '@marketplace/catalog-ops/validation-rules/widget-noisiest-rule'
    ).then((m) => m.NoisiestRuleWidget),
  'validation-rules/blocked-rows': () =>
    import(
      '@marketplace/catalog-ops/validation-rules/widget-blocked-rows'
    ).then((m) => m.BlockedRowsWidget),
  'validation-rules/draft-rules': () =>
    import('@marketplace/catalog-ops/validation-rules/widget-draft-rules').then(
      (m) => m.DraftRulesWidget,
    ),
};
