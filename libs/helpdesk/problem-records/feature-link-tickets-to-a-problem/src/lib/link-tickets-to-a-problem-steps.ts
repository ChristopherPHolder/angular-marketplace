import { FormStep } from '@marketplace/core/forms/util';

/** What “Link tickets to a problem” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Link tickets to a problem',
    schema: {
      fields: [
        {
          name: 'problemTitle',
          label: 'Problem title',
          type: 'text',
          required: true,
        },
        {
          name: 'numbersTickets',
          label: 'Numbers of the tickets',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
