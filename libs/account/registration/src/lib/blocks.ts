// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaBlocks } from '@marketplace/core/areas/util';

export const blocks: AreaBlocks = {
  modules: [
    {
      name: 'account/access',
      label: 'Access',
      area: 'account',
      about: 'Getting in.',
      isAlwaysOn: true,
    },
    {
      name: 'account/profile',
      label: 'Profile',
      area: 'account',
      about: 'What others see about somebody.',
      isAlwaysOn: true,
    },
    {
      name: 'account/addresses',
      label: 'Addresses',
      area: 'account',
      about: 'Where things go.',
    },
    {
      name: 'account/security',
      label: 'Security',
      area: 'account',
      about: 'Keeping an account safe.',
      uses: ['account/access'],
      isAlwaysOn: true,
    },
    {
      name: 'account/privacy',
      label: 'Privacy',
      area: 'account',
      about: 'Who knows what.',
      uses: ['account/access'],
      isAlwaysOn: true,
    },
    {
      name: 'account/preferences',
      label: 'Preferences',
      area: 'account',
      about: 'How the market behaves for somebody.',
      isAlwaysOn: true,
    },
    {
      name: 'account/loyalty',
      label: 'Loyalty',
      area: 'account',
      about: 'Points for coming back.',
    },
    {
      name: 'account/verification',
      label: 'Verification',
      area: 'account',
      about: 'Showing that somebody is real.',
      uses: ['account/profile'],
    },
    {
      name: 'account/organizations',
      label: 'Organizations',
      area: 'account',
      about: 'Buying for a company.',
      uses: ['account/access'],
    },
    {
      name: 'account/referrals',
      label: 'Referrals',
      area: 'account',
      about: 'Bringing friends.',
      uses: ['account/loyalty'],
    },
  ],
  pages: [
    {
      name: 'account/access/sign-in',
      label: 'Sign in',
      module: 'account/access',
      path: 'account/access',
      kind: 'personal',
    },
    {
      name: 'account/access/register',
      label: 'Register',
      module: 'account/access',
      path: 'account/access/register',
      kind: 'personal',
    },
    {
      name: 'account/access/reset-password',
      label: 'Reset password',
      module: 'account/access',
      path: 'account/access/reset-password',
      kind: 'personal',
    },
    {
      name: 'account/access/sign-in-with-a-code',
      label: 'Sign in with a code',
      module: 'account/access',
      path: 'account/access/sign-in-with-a-code',
      kind: 'personal',
    },
    {
      name: 'account/access/confirm-identity',
      label: 'Confirm identity',
      module: 'account/access',
      path: 'account/access/confirm-identity',
      kind: 'personal',
    },
    {
      name: 'account/access/choose-a-company',
      label: 'Choose a company',
      module: 'account/access',
      path: 'account/access/choose-a-company',
      kind: 'personal',
    },
    {
      name: 'account/profile/profile',
      label: 'Profile',
      module: 'account/profile',
      path: 'account/profile',
      kind: 'personal',
    },
    {
      name: 'account/addresses/addresses',
      label: 'Addresses',
      module: 'account/addresses',
      path: 'account/addresses',
      kind: 'personal',
    },
    {
      name: 'account/security/password',
      label: 'Password',
      module: 'account/security',
      path: 'account/security',
      kind: 'personal',
    },
    {
      name: 'account/security/two-step-sign-in',
      label: 'Two step sign in',
      module: 'account/security',
      path: 'account/security/two-step-sign-in',
      kind: 'personal',
    },
    {
      name: 'account/security/sessions',
      label: 'Sessions',
      module: 'account/security',
      path: 'account/security/sessions',
      kind: 'personal',
    },
    {
      name: 'account/privacy/data-and-consent',
      label: 'Data and consent',
      module: 'account/privacy',
      path: 'account/privacy',
      kind: 'personal',
    },
    {
      name: 'account/privacy/download-my-data',
      label: 'Download my data',
      module: 'account/privacy',
      path: 'account/privacy/download-my-data',
      kind: 'personal',
    },
    {
      name: 'account/privacy/delete-account',
      label: 'Delete account',
      module: 'account/privacy',
      path: 'account/privacy/delete-account',
      kind: 'personal',
    },
    {
      name: 'account/preferences/notification-settings',
      label: 'Notification settings',
      module: 'account/preferences',
      path: 'account/preferences',
      kind: 'personal',
    },
    {
      name: 'account/preferences/reading-and-display',
      label: 'Reading and display',
      module: 'account/preferences',
      path: 'account/preferences/reading-and-display',
      kind: 'personal',
    },
    {
      name: 'account/loyalty/membership',
      label: 'Membership',
      module: 'account/loyalty',
      path: 'account/loyalty',
      kind: 'personal',
    },
    {
      name: 'account/loyalty/rewards',
      label: 'Rewards',
      module: 'account/loyalty',
      path: 'account/loyalty/rewards',
      kind: 'personal',
    },
    {
      name: 'account/verification/identity-check',
      label: 'Identity check',
      module: 'account/verification',
      path: 'account/verification',
      kind: 'personal',
    },
    {
      name: 'account/verification/business-check',
      label: 'Business check',
      module: 'account/verification',
      path: 'account/verification/business-check',
      kind: 'personal',
    },
    {
      name: 'account/organizations/company-account',
      label: 'Company account',
      module: 'account/organizations',
      path: 'account/organizations',
      kind: 'personal',
    },
    {
      name: 'account/organizations/company-members',
      label: 'Company members',
      module: 'account/organizations',
      path: 'account/organizations/company-members',
      kind: 'personal',
    },
    {
      name: 'account/organizations/approvals',
      label: 'Approvals',
      module: 'account/organizations',
      path: 'account/organizations/approvals',
      kind: 'personal',
    },
    {
      name: 'account/referrals/invite-friends',
      label: 'Invite friends',
      module: 'account/referrals',
      path: 'account/referrals',
      kind: 'personal',
    },
  ],
  widgets: [
    {
      name: 'account/access/sign-in-prompt',
      label: 'Sign in prompt',
      module: 'account/access',
      designs: ['note', 'card'],
    },
    {
      name: 'account/profile/profile-completeness',
      label: 'Profile completeness',
      module: 'account/profile',
    },
    {
      name: 'account/profile/account-menu',
      label: 'Account menu',
      module: 'account/profile',
    },
    {
      name: 'account/addresses/address-picker',
      label: 'Address picker',
      module: 'account/addresses',
    },
    {
      name: 'account/security/security-check',
      label: 'Security check',
      module: 'account/security',
    },
    {
      name: 'account/privacy/consent-banner',
      label: 'Consent banner',
      module: 'account/privacy',
    },
    {
      name: 'account/loyalty/points-balance',
      label: 'Points balance',
      module: 'account/loyalty',
    },
    {
      name: 'account/loyalty/reward-offer',
      label: 'Reward offer',
      module: 'account/loyalty',
    },
    {
      name: 'account/organizations/company-switcher',
      label: 'Company switcher',
      module: 'account/organizations',
    },
    {
      name: 'account/referrals/referral-banner',
      label: 'Referral banner',
      module: 'account/referrals',
      like: 'blocks/notices/notice',
    },
  ],
  widgetSettings: {
    'account/access/sign-in-prompt': () =>
      import('@marketplace/account/access/widget-sign-in-prompt').then(
        (m) => m.signInPromptSettings,
      ),
    'account/profile/profile-completeness': () =>
      import('@marketplace/account/profile/widget-profile-completeness').then(
        (m) => m.profileCompletenessSettings,
      ),
    'account/profile/account-menu': () =>
      import('@marketplace/account/profile/widget-account-menu').then(
        (m) => m.accountMenuSettings,
      ),
    'account/addresses/address-picker': () =>
      import('@marketplace/account/addresses/widget-address-picker').then(
        (m) => m.addressPickerSettings,
      ),
    'account/security/security-check': () =>
      import('@marketplace/account/security/widget-security-check').then(
        (m) => m.securityCheckSettings,
      ),
    'account/privacy/consent-banner': () =>
      import('@marketplace/account/privacy/widget-consent-banner').then(
        (m) => m.consentBannerSettings,
      ),
    'account/loyalty/points-balance': () =>
      import('@marketplace/account/loyalty/widget-points-balance').then(
        (m) => m.pointsBalanceSettings,
      ),
    'account/loyalty/reward-offer': () =>
      import('@marketplace/account/loyalty/widget-reward-offer').then(
        (m) => m.rewardOfferSettings,
      ),
    'account/organizations/company-switcher': () =>
      import('@marketplace/account/organizations/widget-company-switcher').then(
        (m) => m.companySwitcherSettings,
      ),
  },
};
