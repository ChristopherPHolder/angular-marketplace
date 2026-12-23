import { FormStep } from '@marketplace/core/forms/util';

/** What “Join two datasets” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Join two datasets',
    schema: {
      fields: [
        {
          name: 'firstDataset',
          label: 'First dataset',
          type: 'text',
          required: true,
        },
        {
          name: 'secondDataset',
          label: 'Second dataset',
          type: 'text',
          required: true,
        },
        {
          name: 'matchingField',
          label: 'Matching field',
          type: 'text',
          required: true,
        },
        {
          name: 'keepRowsWithout',
          label: 'Keep rows without a match',
          type: 'yes-no',
        },
      ],
    },
  },
];
