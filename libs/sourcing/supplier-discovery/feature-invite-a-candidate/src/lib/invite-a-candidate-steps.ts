import { FormStep } from '@marketplace/core/forms/util';

/** What “Invite a candidate” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Invite a candidate',
    schema: {
      fields: [
        {
          name: 'companyName',
          label: 'Company name',
          type: 'text',
          required: true,
        },
        {
          name: 'contactPerson',
          label: 'Contact person',
          type: 'text',
          required: true,
        },
        {
          name: 'eMail',
          label: 'E-mail',
          type: 'email',
          required: true,
          autocomplete: 'email',
        },
        { name: 'whyThem', label: 'Why them?', type: 'long-text' },
      ],
    },
  },
];
