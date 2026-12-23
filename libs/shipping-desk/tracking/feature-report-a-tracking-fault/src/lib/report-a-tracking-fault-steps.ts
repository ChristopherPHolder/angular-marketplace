import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Report a tracking fault” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Fault',
    schema: {
      fields: [
        {
          name: 'trackingNumber',
          label: 'Tracking number',
          type: 'text',
          required: true,
        },
        {
          name: 'problem',
          label: 'Problem',
          type: 'choice',
          required: true,
          options: toOptions([
            'No scans',
            'Wrong status',
            'Marked delivered but missing',
            'Wrong address',
          ]),
        },
      ],
    },
  },
  {
    name: 'Detail',
    schema: {
      fields: [
        { name: 'buyerSays', label: 'What the buyer says', type: 'long-text' },
      ],
    },
  },
];
