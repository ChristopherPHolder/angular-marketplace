import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Adjust a reserve” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Reserve',
    schema: {
      fields: [
        {
          name: 'claimNumber',
          label: 'Claim number',
          type: 'text',
          required: true,
        },
        {
          name: 'newAmount',
          label: 'New amount',
          type: 'number',
          required: true,
          min: 0,
          max: 10000000,
        },
      ],
    },
  },
  {
    name: 'Why',
    schema: {
      fields: [
        {
          name: 'ground',
          label: 'Ground',
          type: 'choice',
          required: true,
          options: toOptions([
            'New evidence',
            'Assessor report',
            'Settlement talks',
            'Claim closed',
          ]),
        },
        { name: 'note', label: 'Note', type: 'long-text' },
      ],
    },
  },
];
