// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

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
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
