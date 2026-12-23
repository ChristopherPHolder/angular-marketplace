// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'access/sign-in-prompt': () =>
    import('@marketplace/account/access/widget-sign-in-prompt').then(
      (m) => m.SignInPromptWidget,
    ),
  'profile/profile-completeness': () =>
    import('@marketplace/account/profile/widget-profile-completeness').then(
      (m) => m.ProfileCompletenessWidget,
    ),
  'profile/account-menu': () =>
    import('@marketplace/account/profile/widget-account-menu').then(
      (m) => m.AccountMenuWidget,
    ),
  'addresses/address-picker': () =>
    import('@marketplace/account/addresses/widget-address-picker').then(
      (m) => m.AddressPickerWidget,
    ),
  'security/security-check': () =>
    import('@marketplace/account/security/widget-security-check').then(
      (m) => m.SecurityCheckWidget,
    ),
  'privacy/consent-banner': () =>
    import('@marketplace/account/privacy/widget-consent-banner').then(
      (m) => m.ConsentBannerWidget,
    ),
  'loyalty/points-balance': () =>
    import('@marketplace/account/loyalty/widget-points-balance').then(
      (m) => m.PointsBalanceWidget,
    ),
  'loyalty/reward-offer': () =>
    import('@marketplace/account/loyalty/widget-reward-offer').then(
      (m) => m.RewardOfferWidget,
    ),
  'organizations/company-switcher': () =>
    import('@marketplace/account/organizations/widget-company-switcher').then(
      (m) => m.CompanySwitcherWidget,
    ),
  'referrals/referral-banner': () =>
    import('@marketplace/account/referrals/widget-referral-banner').then(
      (m) => m.ReferralBannerWidget,
    ),
};
