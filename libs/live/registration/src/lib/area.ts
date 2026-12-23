// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const liveArea: AreaRegistration = {
  path: 'live',
  isForStaff: false,
  domains: [
    'home',
    'shows',
    'room',
    'replays',
    'planning',
    'control-room',
    'audience',
    'moderation',
    'results',
    'hosts',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'live',
    {
      home: ['live-now'],
      shows: ['next-show'],
      replays: ['best-moments'],
      audience: ['live-vote'],
      results: ['show-sales'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
