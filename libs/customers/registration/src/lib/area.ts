// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const customersArea: AreaRegistration = {
  path: 'customers',
  isForStaff: true,
  domains: [
    'today',
    'timelines',
    'segments',
    'follow-ups',
    'calls',
    'win-back',
    'key-accounts',
    'goodwill',
    'portfolios',
    'letters',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'customers',
    {
      today: ['new-customers'],
      timelines: ['customer-summary'],
      segments: ['segment-size'],
      'follow-ups': ['follow-ups-due'],
      'win-back': ['customers-at-risk'],
      'key-accounts': ['key-account-health'],
      goodwill: ['goodwill-this-month'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
