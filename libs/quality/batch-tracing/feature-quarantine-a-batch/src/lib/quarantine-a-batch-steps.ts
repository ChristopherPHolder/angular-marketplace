import { FormStep } from '@marketplace/core/forms/util';

/** What “Quarantine a batch” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Quarantine a batch',
    schema: {
      fields: [
        {
          name: 'batchBlock',
          label: 'Batch to block',
          type: 'text',
          required: true,
        },
        {
          name: 'reasonBlocking',
          label: 'Reason for blocking',
          type: 'long-text',
          required: true,
        },
        { name: 'tellShopsNow', label: 'Tell the shops now', type: 'yes-no' },
      ],
    },
  },
];
