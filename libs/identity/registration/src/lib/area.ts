// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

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
  widgets: widgetsOf(
    'identity',
    {
      home: ['sign-ins-today', 'locked-accounts', 'dormant-accounts'],
      'single-sign-on': [
        'failing-provider',
        'certificate-expiry',
        'fallback-use',
      ],
      provisioning: ['pending-changes', 'orphan-accounts', 'last-sync'],
      'role-catalog': ['unused-permissions', 'wide-roles', 'recent-changes'],
      'access-requests': ['waiting-on-me', 'expiring-grants', 'my-access'],
      'access-reviews': ['reviews-overdue', 'items-left', 'risky-grants'],
      'separation-of-duties': [
        'open-conflicts',
        'exceptions-ending',
        'top-conflict',
      ],
      sessions: ['concurrent-now', 'odd-locations', 'long-sessions'],
      'authentication-policy': [
        'without-second-factor',
        'blocked-attempts',
        'policy-exceptions',
      ],
      'service-accounts': ['secrets-ageing', 'unowned-accounts', 'last-used'],
      'delegated-admin': [
        'companies-without-admin',
        'recent-appointments',
        'admin-actions',
      ],
      'activity-trail': ['sensitive-actions', 'after-hours', 'export-status'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
