import { FormStep } from '@marketplace/core/forms/util';

/** What “Ask another store” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'What',
    schema: {
      fields: [
        { name: 'item', label: 'Item', type: 'text', required: true },
        {
          name: 'many',
          label: 'How many',
          type: 'number',
          required: true,
          min: 1,
          max: 100,
        },
      ],
    },
  },
  {
    name: 'Where and when',
    schema: {
      fields: [
        {
          name: 'whichStore',
          label: 'Which store',
          type: 'text',
          required: true,
        },
        { name: 'neededBy', label: 'Needed by', type: 'date' },
        {
          name: 'waitingCustomer',
          label: 'For a waiting customer',
          type: 'yes-no',
        },
      ],
    },
  },
];
