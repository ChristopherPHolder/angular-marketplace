import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Set up a gift program” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Company',
    schema: {
      fields: [
        {
          name: 'companyName',
          label: 'Company name',
          type: 'text',
          required: true,
        },
        {
          name: 'contactName',
          label: 'Contact name',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Budget',
    schema: {
      fields: [
        {
          name: 'giftsPerYear',
          label: 'Gifts per year',
          type: 'number',
          min: 1,
          max: 100000,
        },
        {
          name: 'amountPerPerson',
          label: 'Amount per person',
          type: 'number',
          required: true,
          min: 5,
          max: 5000,
        },
        {
          name: 'occasion',
          label: 'Occasion',
          type: 'choice',
          required: true,
          options: toOptions([
            'Holidays',
            'Anniversaries',
            'Onboarding',
            'Thank you',
          ]),
        },
      ],
    },
  },
];
