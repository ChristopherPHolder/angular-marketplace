import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'seller-credit/credit-offer': {
    like: 'blocks/notices/notice',
    options: {
      title: 'Money for your next stock',
      text: 'Get an advance now and pay it back from what you sell.',
      link: 'See the offer',
      path: 'earnings/seller-credit',
      tone: 'success',
    },
  },
};
