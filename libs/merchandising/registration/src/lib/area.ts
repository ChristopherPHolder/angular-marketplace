// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const merchandisingArea: AreaRegistration = {
  path: 'merchandising',
  isForStaff: true,
  domains: [
    'home',
    'category-curation',
    'ranking-rules',
    'synonyms',
    'collections-planning',
    'assortment',
    'visual',
    'slots',
    'cross-sell',
    'labels-badges',
    'brand-stores',
    'launch-control',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'merchandising',
    {
      home: ['slots-empty', 'today-s-launches', 'underperformers'],
      'category-curation': ['pinned-items', 'dead-ends', 'conversion-by-rank'],
      'ranking-rules': ['active-boosts', 'clashing-rules', 'biggest-mover'],
      synonyms: ['no-results-today', 'new-terms', 'helpful-synonyms'],
      'collections-planning': [
        'going-live',
        'thin-collections',
        'sold-out-share',
      ],
      assortment: ['range-health', 'gaps', 'long-tail'],
      visual: ['top-image', 'spots-missing', 'fresh-looks'],
      slots: ['unsold-slots', 'next-change', 'yield-today'],
      'cross-sell': ['suggested-pairs', 'attach-rate', 'stale-pairs'],
      'labels-badges': ['over-badged', 'expiring-badges', 'click-uplift'],
      'brand-stores': ['brand-visits', 'followers-gained', 'stale-stores'],
      'launch-control': ['countdown', 'waiting-visitors', 'stock-for-launch'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
