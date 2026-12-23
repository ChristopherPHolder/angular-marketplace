// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const planningArea: AreaRegistration = {
  path: 'planning',
  isForStaff: true,
  domains: [
    'home',
    'demand',
    'supply',
    'inventory-targets',
    'open-to-buy',
    'markdowns',
    'new-products',
    'capacity',
    'scenarios',
    'supplier-collaboration',
    'lead-times',
    'allocation-planning',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'planning',
    {
      home: ['cycle-deadline', 'inputs-missing', 'forecast-headline'],
      demand: ['biggest-error', 'spiking-items', 'overrides'],
      supply: ['shortfall-ahead', 'late-inbound', 'cover-in-weeks'],
      'inventory-targets': ['overstock', 'understock', 'target-changes'],
      'open-to-buy': ['left-to-spend', 'committed', 'overbought'],
      markdowns: ['aging-stock', 'next-wave', 'margin-given'],
      'new-products': ['launches-ahead', 'early-sales', 'forecast-gap'],
      capacity: ['space-left', 'peak-week', 'labour-need'],
      scenarios: ['best-case', 'worst-case', 'key-assumption'],
      'supplier-collaboration': [
        'unconfirmed',
        'capacity-warnings',
        'lead-time-shifts',
      ],
      'lead-times': ['longest-lead', 'getting-worse', 'disruption-news'],
      'allocation-planning': [
        'starved-stores',
        'surplus-stores',
        'transfers-due',
      ],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
