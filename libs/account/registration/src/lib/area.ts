// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const accountArea: AreaRegistration = {
  path: 'account',
  isForStaff: false,
  domains: [
    'access',
    'profile',
    'addresses',
    'security',
    'privacy',
    'preferences',
    'loyalty',
    'verification',
    'organizations',
    'referrals',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'account',
    {
      access: ['sign-in-prompt'],
      profile: ['profile-completeness', 'account-menu'],
      addresses: ['address-picker'],
      security: ['security-check'],
      privacy: ['consent-banner'],
      loyalty: ['points-balance', 'reward-offer'],
      organizations: ['company-switcher'],
      referrals: ['referral-banner'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [
    {
      name: 'sign-in.start',
      module: 'account/access',
      load: () =>
        import('@marketplace/account/access/data-access').then(
          (m) => m.signInStart,
        ),
    },
    {
      name: 'identity.confirm',
      module: 'account/access',
      load: () =>
        import('@marketplace/account/access/data-access').then(
          (m) => m.identityConfirm,
        ),
    },
    {
      name: 'company.switch',
      module: 'account/access',
      load: () =>
        import('@marketplace/account/access/data-access').then(
          (m) => m.companySwitch,
        ),
    },
  ],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
