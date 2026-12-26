import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'referrals/referral-banner': {
    like: 'blocks/notices/notice',
    options: {
      title: 'Bring a friend',
      text: 'You both get credit once their first order arrives.',
      link: 'Invite somebody',
      path: 'account/referrals',
    },
  },
};
