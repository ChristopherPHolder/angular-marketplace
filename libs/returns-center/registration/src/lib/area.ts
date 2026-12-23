// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const returnsCenterArea: AreaRegistration = {
  path: 'returns-center',
  isForStaff: true,
  domains: [
    'home',
    'policies',
    'reasons',
    'labels',
    'receiving',
    'inspection',
    'refund-decisions',
    'exchanges',
    'disposition',
    'vendor-returns',
    'abuse-screening',
    'drop-off',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'returns-center',
    {
      home: ['returns-today', 'awaiting-decision', 'refund-backlog'],
      policies: ['exceptions-made', 'window-length', 'policy-gaps'],
      reasons: ['top-reason', 'rising-reason', 'product-hotspots'],
      labels: ['labels-this-week', 'cost-per-return', 'unused-spend'],
      receiving: ['arriving-today', 'unmatched-parcels', 'dock-queue'],
      inspection: ['to-inspect', 'disposal-share', 'inspector-pace'],
      'refund-decisions': [
        'refunds-waiting',
        'auto-refund-share',
        'large-refunds',
      ],
      exchanges: ['kept-revenue', 'popular-swaps', 'stock-for-swaps'],
      disposition: ['recovery-rate', 'lots-waiting', 'write-off-total'],
      'vendor-returns': ['credits-due', 'vendor-disputes', 'aging-returns'],
      'abuse-screening': [
        'high-risk-today',
        'pattern-alerts',
        'blocked-returns',
      ],
      'drop-off': ['nearest-drop-off', 'bins-full', 'next-collection'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
