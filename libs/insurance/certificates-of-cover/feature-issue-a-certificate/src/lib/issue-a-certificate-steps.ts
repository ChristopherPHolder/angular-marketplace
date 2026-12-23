import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Issue a certificate” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Certificate',
    schema: {
      fields: [
        {
          name: 'coverNumber',
          label: 'Cover number',
          type: 'text',
          required: true,
        },
        { name: 'send', label: 'Send to', type: 'text', required: true },
      ],
    },
  },
  {
    name: 'Form',
    schema: {
      fields: [
        {
          name: 'language',
          label: 'Language',
          type: 'choice',
          required: true,
          options: toOptions(['English', 'German', 'French', 'Spanish']),
        },
        { name: 'addSumInsured', label: 'Add the sum insured', type: 'yes-no' },
      ],
    },
  },
];
