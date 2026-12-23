// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const repairsArea: AreaRegistration = {
  path: 'repairs',
  isForStaff: true,
  forVisitors: ['trade-in'],
  domains: [
    'today',
    'intake',
    'grading',
    'jobs',
    'estimates',
    'spare-parts',
    'final-checks',
    'resale',
    'trade-in',
    'recycling',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'repairs',
    {
      today: ['workshop-load'],
      intake: ['waiting-items'],
      grading: ['grades-this-month'],
      jobs: ['repair-status'],
      estimates: ['estimates-to-approve'],
      'spare-parts': ['missing-parts'],
      resale: ['resale-value'],
      'trade-in': ['trade-in-value'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [
    {
      name: 'trade-in.start',
      module: 'repairs/trade-in',
      signedIn: true,
      load: () =>
        import('@marketplace/repairs/trade-in/data-access').then(
          (m) => m.tradeInStart,
        ),
    },
  ],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
