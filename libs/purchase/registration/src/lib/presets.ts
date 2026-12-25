import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'vouchers/voucher-banner': {
    like: 'blocks/notices/notice',
    options: {
      title: 'Ten percent off your first order',
      text: 'Use the code HELLO10 at the checkout.',
      link: 'All codes',
      path: 'purchase/vouchers',
      as: 'bar',
    },
  },
  'escrow/escrow-explainer': {
    like: 'blocks/text/steps',
    options: {
      title: 'We keep your money until all is well',
      steps: [
        {
          title: 'You pay us',
          text: 'Not the seller. They see that the money is there, and send it.',
        },
        {
          title: 'You have a look',
          text: 'You have three days once it is with you. Tell us when something is wrong.',
        },
        {
          title: 'The seller gets paid',
          text: 'When you say all is well, or when the three days are over.',
        },
      ],
    },
  },
};
