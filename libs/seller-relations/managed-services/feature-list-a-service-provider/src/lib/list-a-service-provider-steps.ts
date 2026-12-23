import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “List a service provider” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Provider',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        {
          name: 'service',
          label: 'Service',
          type: 'choice',
          required: true,
          options: toOptions([
            'Photography',
            'Translation',
            'Advertising',
            'Accounting',
            'Fulfilment',
          ]),
        },
      ],
    },
  },
  {
    name: 'Contact',
    schema: {
      fields: [
        { name: 'website', label: 'Website', type: 'link', required: true },
        {
          name: 'eMail',
          label: 'E-mail',
          type: 'email',
          required: true,
          autocomplete: 'email',
        },
        {
          name: 'makesThemGood',
          label: 'What makes them good',
          type: 'long-text',
        },
      ],
    },
  },
];
