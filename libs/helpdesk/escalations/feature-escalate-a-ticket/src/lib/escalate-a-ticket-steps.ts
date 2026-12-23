import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Escalate a ticket” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Escalate a ticket',
    schema: {
      fields: [
        {
          name: 'ticketEscalate',
          label: 'Ticket to escalate',
          type: 'text',
          required: true,
        },
        {
          name: 'reason',
          label: 'Reason',
          type: 'choice',
          required: true,
          options: toOptions([
            'Legal',
            'Money',
            'Repeated contact',
            'Angry customer',
            'Technical',
          ]),
        },
        { name: 'tried', label: 'What you tried', type: 'long-text' },
      ],
    },
  },
];
