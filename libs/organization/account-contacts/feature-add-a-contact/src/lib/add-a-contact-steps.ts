import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Add a contact” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Add a contact',
    schema: {
      fields: [
        {
          name: 'fullName',
          label: 'Full name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        {
          name: 'eMail',
          label: 'E-mail',
          type: 'email',
          required: true,
          autocomplete: 'email',
        },
        { name: 'phone', label: 'Phone', type: 'phone', autocomplete: 'tel' },
        {
          name: 'responsible',
          label: 'Responsible for',
          type: 'choice',
          required: true,
          options: toOptions([
            'Orders',
            'Invoices',
            'Deliveries',
            'Contracts',
            'Escalations',
          ]),
        },
      ],
    },
  },
];
