import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Request better content” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Request better content',
    schema: {
      fields: [
        {
          name: 'productNumbersOne',
          label: 'Product numbers, one per line',
          type: 'long-text',
          required: true,
        },
        {
          name: 'needsWork',
          label: 'What needs work?',
          type: 'choice',
          required: true,
          options: toOptions([
            'Title',
            'Description',
            'Attributes',
            'Translation',
          ]),
        },
        { name: 'language', label: 'Language', type: 'text' },
      ],
    },
  },
];
