import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Become a host” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'You',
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
      ],
    },
  },
  {
    name: 'Your show',
    schema: {
      fields: [
        {
          name: 'wouldSell',
          label: 'What would you sell?',
          type: 'long-text',
          required: true,
        },
        {
          name: 'oftenCouldGo',
          label: 'How often could you go live?',
          type: 'choice',
          required: true,
          options: toOptions(['Weekly', 'Monthly', 'Now and then']),
        },
        { name: 'videoTalking', label: 'A video of you talking', type: 'link' },
      ],
    },
  },
];
