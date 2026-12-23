import { FormStep } from '@marketplace/core/forms/util';

/** What “Collect a signature” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Collect a signature',
    schema: {
      fields: [
        {
          name: 'quoteTitle',
          label: 'Quote title',
          type: 'text',
          required: true,
        },
        { name: 'signedBy', label: 'Signed by', type: 'text', required: true },
        {
          name: 'agreesPrice',
          label: 'Agrees to the price',
          type: 'yes-no',
          required: true,
        },
      ],
    },
  },
];
