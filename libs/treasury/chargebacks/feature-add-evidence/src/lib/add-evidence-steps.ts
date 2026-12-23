import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Add evidence” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Add evidence',
    schema: {
      fields: [
        {
          name: 'disputeNumber',
          label: 'Dispute number',
          type: 'text',
          required: true,
        },
        {
          name: 'kind',
          label: 'Kind',
          type: 'choice',
          required: true,
          options: toOptions([
            'Proof of delivery',
            'Messages',
            'Signature',
            'Refund record',
          ]),
        },
        {
          name: 'linkFile',
          label: 'Link to the file',
          type: 'link',
          required: true,
        },
      ],
    },
  },
];
