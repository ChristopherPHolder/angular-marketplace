// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

export const organizationArea: AreaRegistration = {
  path: 'organization',
  isForStaff: false,
  domains: [
    'home',
    'units',
    'members',
    'roles',
    'approval-rules',
    'spending-limits',
    'delegations',
    'payment-terms',
    'tax-exemptions',
    'account-contacts',
    'standing-instructions',
    'account-documents',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
