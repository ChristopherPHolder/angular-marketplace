// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const rulesEngineArea: AreaRegistration = {
  path: 'rules-engine',
  isForStaff: true,
  domains: [
    'home',
    'fact-models',
    'simulation',
    'rule-approvals',
    'rule-releases',
    'eligibility',
    'fees-rules',
    'limits',
    'routing-rules',
    'notifications-logic',
    'rule-library',
    'decision-log',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'rules-engine',
    {
      home: ['recently-changed', 'errors-in-rules', 'evaluations-today'],
      'fact-models': ['unused-facts', 'missing-values', 'schema-changes'],
      simulation: ['changed-outcomes', 'run-time', 'coverage'],
      'rule-approvals': ['waiting-for-me', 'stale-reviews', 'rejected-changes'],
      'rule-releases': ['next-release', 'live-version', 'failed-checks'],
      eligibility: ['refused-today', 'borderline-cases', 'rule-reach'],
      'fees-rules': ['applied-today', 'complaints', 'stacked-charges'],
      limits: ['limits-hit', 'bot-suspicion', 'top-item'],
      'routing-rules': ['misrouted', 'rule-order', 'queue-share'],
      'notifications-logic': ['muted-by-rule', 'duplicate-risk', 'channel-mix'],
      'rule-library': [
        'popular-templates',
        'new-this-month',
        'outdated-copies',
      ],
      'decision-log': ['unexpected-results', 'slow-rules', 'traces-stored'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
