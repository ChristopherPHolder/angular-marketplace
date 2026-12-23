import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Explain a late order” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Explain a late order',
    schema: {
      fields: [
        {
          name: 'orderNumber',
          label: 'Order number',
          type: 'text',
          required: true,
        },
        {
          name: 'reason',
          label: 'Reason',
          type: 'choice',
          required: true,
          options: toOptions([
            'Stock error',
            'Carrier delay',
            'Holiday',
            'Illness',
            'Other',
          ]),
        },
        {
          name: 'happened',
          label: 'What happened?',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
