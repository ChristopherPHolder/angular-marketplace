import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Accept a deliverable” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Accept a deliverable',
    schema: {
      fields: [
        {
          name: 'deliverable',
          label: 'Deliverable',
          type: 'text',
          required: true,
        },
        {
          name: 'deliveringVendor',
          label: 'Delivering vendor',
          type: 'text',
          required: true,
        },
        {
          name: 'verdict',
          label: 'Verdict',
          type: 'choice',
          required: true,
          options: toOptions(['Accepted', 'Accepted with notes', 'Sent back']),
        },
      ],
    },
  },
];
