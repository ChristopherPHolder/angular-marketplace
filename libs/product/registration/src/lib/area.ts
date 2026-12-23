// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const productArea: AreaRegistration = {
  path: 'product',
  isForStaff: false,
  domains: ['records', 'checklists', 'compatibility', 'sizes', 'calculators'],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'product',
    {
      facts: [
        'fact-table',
        'share-of-a-day',
        'amount-breakdown',
        'headline-number',
      ],
      labels: ['feature-tags', 'ingredient-list', 'suited-for'],
      records: ['dated-log', 'entry-table', 'family-tree', 'programme'],
      scales: [
        'class-label',
        'wear-meter',
        'level',
        'suitable-range',
        'profile',
      ],
      checklists: ['what-is-included', 'requirements'],
      compatibility: [
        'fits-mine',
        'space-check',
        'combination-check',
        'code-lookup',
      ],
      sizes: [
        'size-table',
        'size-converter',
        'size-finder',
        'how-it-fits',
        'compare-with-mine',
      ],
      calculators: [
        'running-costs',
        'quantity-needed',
        'bulk-price',
        'return-on-investment',
        'range-by-conditions',
        'scaled-amounts',
      ],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
