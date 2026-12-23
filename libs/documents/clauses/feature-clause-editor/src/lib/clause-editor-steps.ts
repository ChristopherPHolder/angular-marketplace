import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Clause editor” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Clause',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        {
          name: 'belongs',
          label: 'Belongs to',
          type: 'choice',
          required: true,
          options: toOptions([
            'Payment',
            'Delivery',
            'Liability',
            'Ending',
            'Privacy',
          ]),
        },
      ],
    },
  },
  {
    name: 'Text',
    schema: {
      fields: [
        {
          name: 'wording',
          label: 'Wording',
          type: 'long-text',
          required: true,
        },
        { name: 'whenUse', label: 'When to use it', type: 'long-text' },
      ],
    },
  },
];
