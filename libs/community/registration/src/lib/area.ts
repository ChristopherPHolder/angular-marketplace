// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const communityArea: AreaRegistration = {
  path: 'community',
  isForStaff: false,
  domains: ['forums', 'groups', 'stories', 'members', 'experts'],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'community',
    {
      forums: ['latest-threads'],
      groups: ['group-card'],
      stories: ['story-strip'],
      members: ['member-card'],
      experts: ['expert-answer'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
