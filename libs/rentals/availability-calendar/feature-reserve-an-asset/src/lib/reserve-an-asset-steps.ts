import { FormStep } from '@marketplace/core/forms/util';

/** What “Reserve an asset” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Reserve an asset',
    schema: {
      fields: [
        { name: 'startsAt', label: 'Starts', type: 'date', required: true },
        {
          name: 'people',
          label: 'People',
          type: 'number',
          required: true,
          min: 0,
        },
        { name: 'place', label: 'Meeting point', type: 'text', required: true },
        { name: 'note', label: 'Note', type: 'long-text' },
      ],
    },
  },
];
