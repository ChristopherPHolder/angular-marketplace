import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'landing/trust-strip': {
    like: 'blocks/text/topics',
    options: {
      title: 'Good to know before you buy',
      topics: [
        {
          title: 'Your money is safe',
          text: 'We keep the payment until you have what you ordered.',
        },
        {
          title: 'Thirty days to return',
          text: 'Send it back when it isn’t what you expected.',
        },
        {
          title: 'Sellers we know',
          text: 'Everybody who sells here has shown us who they are.',
        },
        {
          title: 'Somebody answers',
          text: 'Seven days a week, usually within the hour.',
        },
      ],
    },
  },
  'trends/price-index': {
    like: 'blocks/numbers/chart-block',
    options: {
      title: 'What things cost this year',
      measure: 'Usual price',
      rows: [
        { label: 'January', value: 214 },
        { label: 'February', value: 209 },
        { label: 'March', value: 221 },
        { label: 'April', value: 236 },
        { label: 'May', value: 241 },
        { label: 'June', value: 228 },
      ],
      as: 'line',
      isMoney: true,
    },
  },
};
