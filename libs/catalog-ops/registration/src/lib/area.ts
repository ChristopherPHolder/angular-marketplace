// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const catalogOpsArea: AreaRegistration = {
  path: 'catalog-ops',
  isForStaff: false,
  domains: [
    'home',
    'feeds',
    'matching',
    'offers',
    'variants',
    'attribute-mapping',
    'media-intake',
    'content-enrichment',
    'identifiers',
    'brand-registry',
    'lifecycle',
    'validation-rules',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'catalog-ops',
    {
      home: ['batches-running', 'error-rate', 'products-live'],
      feeds: ['stale-feeds', 'last-import', 'rows-rejected'],
      matching: ['to-review', 'confident-matches', 'unmatched-offers'],
      offers: ['winning-offers', 'out-of-stock-offers', 'price-gaps'],
      variants: ['broken-families', 'missing-sizes', 'merge-suggestions'],
      'attribute-mapping': [
        'unmapped-count',
        'new-source-values',
        'auto-mapped',
      ],
      'media-intake': [
        'missing-images',
        'low-resolution',
        'background-problems',
      ],
      'content-enrichment': [
        'drafts-to-check',
        'language-gaps',
        'lift-estimate',
      ],
      identifiers: ['duplicates-found', 'invalid-codes', 'free-numbers'],
      'brand-registry': ['my-brands', 'unauthorised-sellers', 'claim-status'],
      lifecycle: ['ending-soon', 'stock-of-retiring', 'successor-gaps'],
      'validation-rules': ['noisiest-rule', 'blocked-rows', 'draft-rules'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
