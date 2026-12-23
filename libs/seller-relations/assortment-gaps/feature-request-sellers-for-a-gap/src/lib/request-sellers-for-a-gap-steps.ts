import { FormStep } from '@marketplace/core/forms/util';

/** What “Request sellers for a gap” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Gap',
    schema: {
      fields: [
        { name: 'category', label: 'Category', type: 'text', required: true },
        {
          name: 'buyersLook',
          label: 'What buyers look for',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Goal',
    schema: {
      fields: [
        {
          name: 'sellersWanted',
          label: 'Sellers wanted',
          type: 'number',
          required: true,
          min: 1,
          max: 200,
        },
        { name: 'byWhen', label: 'By when', type: 'date' },
      ],
    },
  },
];
