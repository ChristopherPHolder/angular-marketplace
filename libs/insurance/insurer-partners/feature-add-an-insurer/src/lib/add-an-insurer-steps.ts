import { FormStep } from '@marketplace/core/forms/util';

/** What “Add an insurer” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Insurer',
    schema: {
      fields: [
        {
          name: 'companyName',
          label: 'Company name',
          type: 'text',
          required: true,
        },
        {
          name: 'contactEMail',
          label: 'Contact e-mail',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Business',
    schema: {
      fields: [
        {
          name: 'linesOffered',
          label: 'Lines offered',
          type: 'long-text',
          required: true,
        },
        {
          name: 'licenceNumber',
          label: 'Licence number',
          type: 'text',
          required: true,
        },
      ],
    },
  },
];
