// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const recurringArea: AreaRegistration = {
  path: 'recurring',
  isForStaff: false,
  domains: [
    'home',
    'plans',
    'usage',
    'billing-runs',
    'dunning',
    'delivery-schedules',
    'boxes',
    'retention',
    'entitlements',
    'trials',
    'memberships',
    'revenue-schedules',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'recurring',
    {
      home: ['recurring-revenue', 'new-this-week', 'churn-today'],
      plans: ['popular-plan', 'trial-conversion', 'plan-margin'],
      usage: ['usage-spikes', 'unbilled-usage', 'meter-status'],
      'billing-runs': ['next-run', 'invoices-held', 'run-duration'],
      dunning: ['at-risk-revenue', 'retry-queue', 'expiring-cards'],
      'delivery-schedules': [
        'next-boxes',
        'packing-demand',
        'paused-schedules',
      ],
      boxes: ['this-month-s-box', 'swap-deadline', 'stock-for-boxes'],
      retention: ['save-rate', 'cancel-reasons', 'offers-running'],
      entitlements: ['seats-in-use', 'expiring-access', 'over-used'],
      trials: ['trials-ending', 'activation-rate', 'extension-requests'],
      memberships: ['member-count', 'benefit-use', 'renewals-due'],
      'revenue-schedules': [
        'recognised-this-month',
        'deferred-balance',
        'unposted-lines',
      ],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
