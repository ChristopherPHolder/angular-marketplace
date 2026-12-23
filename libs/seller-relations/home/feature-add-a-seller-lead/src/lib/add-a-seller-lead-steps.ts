import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Add a seller lead” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Lead',
    schema: {
      fields: [
        {
          name: 'businessName',
          label: 'Business name',
          type: 'text',
          required: true,
        },
        {
          name: 'theySell',
          label: 'What they sell',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Contact',
    schema: {
      fields: [
        { name: 'contactPerson', label: 'Contact person', type: 'text' },
        {
          name: 'eMail',
          label: 'E-mail',
          type: 'email',
          autocomplete: 'email',
        },
        {
          name: 'met',
          label: 'How you met',
          type: 'choice',
          options: toOptions(['Fair', 'Referral', 'Search', 'They asked']),
        },
      ],
    },
  },
];
