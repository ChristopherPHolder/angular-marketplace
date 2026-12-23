// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const sustainabilityArea: AreaRegistration = {
  path: 'sustainability',
  isForStaff: true,
  domains: [
    'home',
    'emissions',
    'product-footprint',
    'green-claims',
    'packaging-footprint',
    'circular',
    'supplier-footprint',
    'offsets',
    'low-impact-delivery',
    'repairability',
    'waste',
    'disclosures',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'sustainability',
    {
      home: ['emissions-trend', 'goal-gap', 'next-report'],
      emissions: ['largest-source', 'data-gaps', 'year-to-date'],
      'product-footprint': ['missing-data', 'best-in-class', 'claims-to-check'],
      'green-claims': ['unproven-claims', 'expiring-proof', 'flagged-listings'],
      'packaging-footprint': ['fees-due', 'recyclable-share', 'overpacked'],
      circular: ['waiting-valuation', 'resale-value', 'items-diverted'],
      'supplier-footprint': ['overdue-suppliers', 'highest-impact', 'improved'],
      offsets: ['balance-left', 'project-mix', 'customer-contributions'],
      'low-impact-delivery': [
        'chosen-green',
        'saved-emissions',
        'eligible-lanes',
      ],
      repairability: ['parts-available', 'low-scores', 'requests'],
      waste: ['sorting-errors', 'next-collection', 'cost-of-waste'],
      disclosures: ['missing-data-points', 'due-date', 'assurance-state'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
