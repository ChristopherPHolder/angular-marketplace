// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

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
  widgets: widgetsOf(
    'organization',
    {
      home: ['members-joining', 'account-health', 'setup-steps'],
      units: ['unit-switcher', 'units-without-approver', 'unit-spending'],
      members: ['my-colleagues', 'inactive-members', 'invite-status'],
      roles: ['my-permissions', 'roles-without-holders', 'risky-combinations'],
      'approval-rules': [
        'who-approves-this',
        'rule-conflicts',
        'slow-approvals',
      ],
      'spending-limits': [
        'my-remaining-limit',
        'near-the-limit',
        'raise-requests',
      ],
      delegations: ['who-covers-for-whom', 'starting-soon', 'my-delegation'],
      'payment-terms': ['credit-left', 'overdue-total', 'next-due-date'],
      'tax-exemptions': [
        'certificates-expiring',
        'covered-regions',
        'review-state',
      ],
      'account-contacts': [
        'my-account-manager',
        'escalation-contact',
        'open-conversations',
      ],
      'standing-instructions': [
        'active-instructions',
        'unread-changes',
        'unit-exceptions',
      ],
      'account-documents': [
        'missing-documents',
        'recently-filed',
        'signature-requests',
      ],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
