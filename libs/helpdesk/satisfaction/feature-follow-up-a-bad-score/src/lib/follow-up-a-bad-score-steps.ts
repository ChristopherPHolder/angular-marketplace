import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Follow up a bad score” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Follow up a bad score',
    schema: {
      fields: [
        {
          name: 'ticketNumber',
          label: 'Ticket number',
          type: 'text',
          required: true,
        },
        {
          name: 'did',
          label: 'What you did',
          type: 'choice',
          required: true,
          options: toOptions([
            'Called',
            'Wrote',
            'Offered a voucher',
            'Nothing possible',
          ]),
        },
        { name: 'notes', label: 'Notes', type: 'long-text' },
      ],
    },
  },
];
