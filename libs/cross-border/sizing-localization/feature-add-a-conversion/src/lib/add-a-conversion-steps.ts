import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Add a conversion” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Conversion',
    schema: {
      fields: [
        { name: 'category', label: 'Category', type: 'text', required: true },
        {
          name: 'fromSystem',
          label: 'From system',
          type: 'choice',
          required: true,
          options: toOptions(['EU', 'UK', 'US', 'Japan']),
        },
        {
          name: 'system',
          label: 'To system',
          type: 'choice',
          required: true,
          options: toOptions(['EU', 'UK', 'US', 'Japan']),
        },
      ],
    },
  },
  {
    name: 'Rows',
    schema: {
      fields: [
        {
          name: 'sizePairsOne',
          label: 'Size pairs, one per line',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
