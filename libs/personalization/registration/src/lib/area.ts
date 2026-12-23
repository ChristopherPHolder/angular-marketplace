// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

export const personalizationArea: AreaRegistration = {
  path: 'personalization',
  isForStaff: true,
  domains: [
    'home',
    'audiences',
    'signals',
    'content-targeting',
    'recommendation-models',
    'affinities',
    'journeys-onsite',
    'triggered-messages',
    'consent-preferences',
    'a-b-tests',
    'personal-offers',
    'profiles',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
