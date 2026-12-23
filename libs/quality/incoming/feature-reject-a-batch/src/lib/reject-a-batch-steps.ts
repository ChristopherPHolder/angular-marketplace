import { FormStep } from '@marketplace/core/forms/util';

/** What “Reject a batch” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Reject a batch',
    schema: {
      fields: [
        {
          name: 'rejectedDelivery',
          label: 'Rejected delivery',
          type: 'text',
          required: true,
        },
        {
          name: 'faultFound',
          label: 'Fault found',
          type: 'long-text',
          required: true,
        },
        { name: 'wantReplacement', label: 'Want replacement', type: 'yes-no' },
      ],
    },
  },
];
