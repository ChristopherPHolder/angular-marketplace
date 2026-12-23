// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

export const identityArea: AreaRegistration = {
  path: 'identity',
  isForStaff: true,
  domains: [
    'home',
    'single-sign-on',
    'provisioning',
    'role-catalog',
    'access-requests',
    'access-reviews',
    'separation-of-duties',
    'sessions',
    'authentication-policy',
    'service-accounts',
    'delegated-admin',
    'activity-trail',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
