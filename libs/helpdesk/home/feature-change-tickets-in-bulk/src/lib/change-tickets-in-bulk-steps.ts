import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Change tickets in bulk” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Which',
    schema: {
      fields: [
        {
          name: 'ticketNumbers',
          label: 'Ticket numbers',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Change',
    schema: {
      fields: [
        {
          name: 'newState',
          label: 'New state',
          type: 'choice',
          required: true,
          options: toOptions(['Open', 'Waiting', 'Solved']),
        },
        { name: 'noteHistory', label: 'Note for the history', type: 'text' },
      ],
    },
  },
];
