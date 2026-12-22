import { FormStep } from '@marketplace/core/forms/util';

/** What “Book a viewing” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Book a viewing',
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
