// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const crossBorderArea: AreaRegistration = {
  path: 'cross-border',
  isForStaff: true,
  domains: [
    'home',
    'duties',
    'commodity-codes',
    'restrictions',
    'import-taxes',
    'translations',
    'local-payments',
    'brokers',
    'trade-agreements',
    'sizing-localization',
    'local-rules',
    'exchange-risk',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'cross-border',
    {
      home: ['top-destinations', 'readiness', 'new-restrictions'],
      duties: ['duty-share', 'changed-rates', 'unclassified-goods'],
      'commodity-codes': ['to-classify', 'confidence', 'code-changes'],
      restrictions: ['blocked-orders', 'new-bans', 'affected-listings'],
      'import-taxes': ['next-filing', 'thresholds-near', 'unpaid-tax'],
      translations: ['missing-languages', 'review-queue', 'word-budget'],
      'local-payments': [
        'preferred-method',
        'declines-abroad',
        'fee-per-method',
      ],
      brokers: ['shipments-with-broker', 'broker-response', 'fee-total'],
      'trade-agreements': ['missing-proofs', 'saved-duty', 'expiring-proofs'],
      'sizing-localization': [
        'wrong-size-returns',
        'table-gaps',
        'unit-mismatch',
      ],
      'local-rules': ['deadlines-ahead', 'open-gaps', 'rule-owners'],
      'exchange-risk': ['exposure-today', 'rate-alert', 'hedged-share'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
