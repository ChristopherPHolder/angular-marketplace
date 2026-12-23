import { FormStep } from '@marketplace/core/forms/util';

/** What “Signing order” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'People',
    schema: {
      fields: [
        { name: 'first', label: 'First', type: 'email', required: true },
        { name: 'second', label: 'Second', type: 'email' },
        { name: 'third', label: 'Third', type: 'email' },
      ],
    },
  },
  {
    name: 'Rules',
    schema: {
      fields: [
        {
          name: 'everybodyHasSign',
          label: 'Everybody has to sign in this order',
          type: 'yes-no',
        },
        {
          name: 'daysAnswer',
          label: 'Days to answer',
          type: 'number',
          required: true,
          min: 1,
          max: 60,
        },
        { name: 'noteThem', label: 'A note to them', type: 'long-text' },
      ],
    },
  },
];
