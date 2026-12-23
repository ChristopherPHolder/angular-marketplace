import { FormStep } from '@marketplace/core/forms/util';

/** What “Assign an owner” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Assign an owner',
    schema: {
      fields: [
        {
          name: 'escalatedTicketNumber',
          label: 'Escalated ticket number',
          type: 'text',
          required: true,
        },
        {
          name: 'personResponsible',
          label: 'Person responsible',
          type: 'text',
          required: true,
        },
        {
          name: 'updateCustomerBy',
          label: 'Update the customer by',
          type: 'date',
        },
      ],
    },
  },
];
