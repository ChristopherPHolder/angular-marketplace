// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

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
  'feeds/stale-feeds': preset('records/explorer/record-list', {
    kind: 'source-connection',
    title: 'Stale feeds',
    empty: 'Every feed is fresh',
    as: 'table',
    sort: 'lastRunAt',
    filters: [{ name: 'status', value: 'connected' }],
    whenEmpty: 'say',
  }),
  'feeds/last-import': preset('records/explorer/record-list', {
    kind: 'sync-run',
    title: 'Last imports',
    empty: 'Nothing was imported',
    as: 'rows',
    count: 5,
    sort: '-startedAt',
    filters: [],
    link: 'catalog-ops/feeds/product-feed',
    whenEmpty: 'say',
  }),
  'feeds/rows-rejected': preset('records/explorer/record-breakdown', {
    kind: 'sync-run',
    title: 'Rows that failed',
    empty: 'Nothing was rejected',
    by: 'job',
    sum: 'failed',
    partLabel: 'Job',
    valueLabel: 'Rows',
    whenEmpty: 'say',
  }),
  'matching/to-review': preset('records/explorer/record-list', {
    kind: 'item',
    title: 'Matches to review',
    empty: 'Nothing to review',
    as: 'rows',
    sort: 'completeness',
    filters: [{ name: 'status', value: 'review' }],
    link: 'catalog-ops/matching/match-candidate',
    whenEmpty: 'say',
  }),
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
  'variants/broken-families': preset('records/explorer/record-list', {
    kind: 'item',
    title: 'Sets without all parts',
    empty: 'Every family is complete',
    as: 'table',
    sort: 'completeness',
    filters: [{ name: 'status', value: 'review' }],
    link: 'catalog-ops/variants/variant-family',
    whenEmpty: 'say',
  }),
  'variants/missing-sizes': preset('records/explorer/record-breakdown', {
    kind: 'item',
    title: 'Items by kind',
    empty: 'There are no items',
    by: 'kind',
    partLabel: 'Kind',
    valueLabel: 'Items',
    whenEmpty: 'say',
  }),
  'variants/merge-suggestions': () =>
    import('@marketplace/catalog-ops/variants/widget-merge-suggestions').then(
      (m) => m.MergeSuggestionsWidget,
    ),
  'attribute-mapping/unmapped-count': () =>
    import(
      '@marketplace/catalog-ops/attribute-mapping/widget-unmapped-count'
    ).then((m) => m.UnmappedCountWidget),
  'attribute-mapping/new-source-values': preset(
    'records/explorer/record-list',
    {
      kind: 'category',
      title: 'Categories to map',
      empty: 'Every value is mapped',
      as: 'rows',
      count: 5,
      sort: '-listings',
      filters: [{ name: 'status', value: 'hidden' }],
      link: 'discovery/categories/category',
      whenEmpty: 'say',
    },
  ),
  'attribute-mapping/auto-mapped': () =>
    import(
      '@marketplace/catalog-ops/attribute-mapping/widget-auto-mapped'
    ).then((m) => m.AutoMappedWidget),
  'media-intake/missing-images': () =>
    import('@marketplace/catalog-ops/media-intake/widget-missing-images').then(
      (m) => m.MissingImagesWidget,
    ),
  'media-intake/low-resolution': preset('records/explorer/record-list', {
    kind: 'media-asset',
    title: 'Pictures that were rejected',
    empty: 'No picture was rejected',
    as: 'grid',
    count: 8,
    sort: '-uploadedAt',
    filters: [{ name: 'status', value: 'rejected' }],
    link: 'catalog-ops/media-intake/image-review',
    whenEmpty: 'say',
  }),
  'media-intake/background-problems': () =>
    import(
      '@marketplace/catalog-ops/media-intake/widget-background-problems'
    ).then((m) => m.BackgroundProblemsWidget),
  'content-enrichment/drafts-to-check': preset('records/explorer/record-list', {
    kind: 'task',
    title: 'Texts to check',
    empty: 'Nothing waits',
    as: 'rows',
    sort: 'dueAt',
    filters: [{ name: 'status', value: 'waiting' }],
    link: 'catalog-ops/content-enrichment/enrichment-job',
    whenEmpty: 'say',
  }),
  'content-enrichment/language-gaps': preset(
    'records/explorer/record-breakdown',
    {
      kind: 'task',
      title: 'Open work by kind',
      empty: 'No work is open',
      by: 'kind',
      partLabel: 'Kind',
      valueLabel: 'Tasks',
      whenEmpty: 'say',
    },
  ),
  'content-enrichment/lift-estimate': () =>
    import(
      '@marketplace/catalog-ops/content-enrichment/widget-lift-estimate'
    ).then((m) => m.LiftEstimateWidget),
  'identifiers/duplicates-found': preset('records/explorer/record-list', {
    kind: 'item',
    title: 'Possible duplicates',
    empty: 'No duplicate found',
    as: 'table',
    count: 6,
    sort: 'name',
    filters: [],
    link: 'catalog-ops/identifiers/identifier-record',
    whenEmpty: 'say',
  }),
  'identifiers/invalid-codes': () =>
    import('@marketplace/catalog-ops/identifiers/widget-invalid-codes').then(
      (m) => m.InvalidCodesWidget,
    ),
  'identifiers/free-numbers': preset('records/explorer/record-list', {
    kind: 'certificate',
    title: 'Number certificates',
    empty: 'No licence is on file',
    as: 'rows',
    sort: 'expiresAt',
    filters: [{ name: 'status', value: 'valid' }],
    whenEmpty: 'say',
  }),
  'brand-registry/my-brands': () =>
    import('@marketplace/catalog-ops/brand-registry/widget-my-brands').then(
      (m) => m.MyBrandsWidget,
    ),
  'brand-registry/unauthorised-sellers': preset(
    'records/explorer/record-list',
    {
      kind: 'item',
      title: 'Items to look into',
      empty: 'No unauthorised seller',
      as: 'rows',
      sort: '-updatedAt',
      filters: [{ name: 'status', value: 'review' }],
      whenEmpty: 'say',
    },
  ),
  'brand-registry/claim-status': () =>
    import('@marketplace/catalog-ops/brand-registry/widget-claim-status').then(
      (m) => m.ClaimStatusWidget,
    ),
  'lifecycle/ending-soon': preset('records/explorer/record-list', {
    kind: 'task',
    title: 'Phase-outs to prepare',
    empty: 'Nothing is ending',
    as: 'table',
    sort: 'dueAt',
    filters: [{ name: 'status', value: 'open' }],
    whenEmpty: 'say',
  }),
  'lifecycle/stock-of-retiring': preset('records/explorer/record-list', {
    kind: 'item',
    title: 'Retired items',
    empty: 'No item is retired',
    as: 'rows',
    sort: '-updatedAt',
    filters: [{ name: 'status', value: 'retired' }],
    link: 'catalog-ops/lifecycle/product-record',
    whenEmpty: 'say',
  }),
  'lifecycle/successor-gaps': () =>
    import('@marketplace/catalog-ops/lifecycle/widget-successor-gaps').then(
      (m) => m.SuccessorGapsWidget,
    ),
  'validation-rules/noisiest-rule': preset('records/explorer/record-list', {
    kind: 'business-rule',
    title: 'Noisiest rules',
    empty: 'No rule has matched',
    as: 'table',
    count: 3,
    sort: '-matches',
    filters: [{ name: 'status', value: 'live' }],
    link: 'catalog-ops/validation-rules/validation-rule',
    whenEmpty: 'say',
  }),
  'validation-rules/blocked-rows': preset('records/explorer/record-breakdown', {
    kind: 'business-rule',
    title: 'Matches by area',
    empty: 'Nothing is caught',
    by: 'area',
    sum: 'matches',
    partLabel: 'Area',
    valueLabel: 'Rows',
    whenEmpty: 'say',
  }),
  'validation-rules/draft-rules': preset('records/explorer/record-list', {
    kind: 'business-rule',
    title: 'Draft rules',
    empty: 'No draft',
    as: 'rows',
    sort: 'name',
    filters: [{ name: 'status', value: 'draft' }],
    link: 'catalog-ops/validation-rules/validation-rule',
    whenEmpty: 'say',
  }),
};
