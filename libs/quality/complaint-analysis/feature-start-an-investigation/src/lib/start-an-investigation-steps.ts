import { FormStep } from '@marketplace/core/forms/util';

/** What “Start an investigation” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Start an investigation',
    schema: {
      fields: [
        {
          name: 'productQuestion',
          label: 'Product in question',
          type: 'text',
          required: true,
        },
        {
          name: 'whyLookCloser',
          label: 'Why look closer?',
          type: 'long-text',
          required: true,
        },
        {
          name: 'stopSalesMeanwhile',
          label: 'Stop sales meanwhile',
          type: 'yes-no',
        },
      ],
    },
  },
];
