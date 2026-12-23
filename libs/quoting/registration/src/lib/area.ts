// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const quotingArea: AreaRegistration = {
  path: 'quoting',
  isForStaff: false,
  domains: [
    'home',
    'configurator',
    'templates',
    'negotiations',
    'deal-desk',
    'bundles',
    'opportunities',
    'territories',
    'quotas',
    'incentives',
    'renewals',
    'order-conversion',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'quoting',
    {
      home: ['quotes-expiring', 'my-quotes', 'win-rate'],
      configurator: ['configuration-check', 'popular-options', 'broken-rules'],
      templates: ['default-template', 'outdated-clauses', 'top-templates'],
      negotiations: [
        'awaiting-our-reply',
        'discount-asked',
        'deal-temperature',
      ],
      'deal-desk': ['deals-waiting', 'approval-time', 'largest-deals'],
      bundles: ['best-bundle', 'bundle-savings', 'missing-stock'],
      opportunities: [
        'closing-this-month',
        'stalled-opportunities',
        'forecast-value',
      ],
      territories: ['my-territory', 'coverage-gaps', 'account-count'],
      quotas: ['my-attainment', 'team-leaders', 'days-remaining'],
      incentives: ['earned-so-far', 'next-threshold', 'open-disputes'],
      renewals: ['renewals-at-risk', 'renewal-value', 'owner-workload'],
      'order-conversion': [
        'ready-to-convert',
        'blocked-conversions',
        'converted-today',
      ],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
