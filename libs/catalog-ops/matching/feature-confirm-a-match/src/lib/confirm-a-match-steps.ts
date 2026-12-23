import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Confirm a match” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Confirm a match',
    schema: {
      fields: [
        {
          name: 'offerTitle',
          label: 'Offer title',
          type: 'text',
          required: true,
        },
        {
          name: 'productNumber',
          label: 'Product number',
          type: 'text',
          required: true,
        },
        {
          name: 'verdict',
          label: 'Verdict',
          type: 'choice',
          required: true,
          options: toOptions(['Same product', 'Different', 'Not sure']),
        },
        { name: 'note', label: 'Note', type: 'long-text' },
      ],
    },
  },
];
