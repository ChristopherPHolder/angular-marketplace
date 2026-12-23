import { FormStep } from '@marketplace/core/forms/util';

/** What “Merge items” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Items',
    schema: {
      fields: [
        {
          name: 'keepThisItem',
          label: 'Keep this item number',
          type: 'text',
          required: true,
        },
        {
          name: 'removeThisItem',
          label: 'Remove this item number',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Check',
    schema: {
      fields: [
        {
          name: 'whyAreThey',
          label: 'Why are they the same?',
          type: 'long-text',
        },
        {
          name: 'iComparedBoth',
          label: 'I compared both',
          type: 'yes-no',
          required: true,
        },
      ],
    },
  },
];
