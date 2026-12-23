import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Book a season order” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Season',
    schema: {
      fields: [
        {
          name: 'season',
          label: 'Season',
          type: 'choice',
          required: true,
          options: toOptions(['Spring', 'Summer', 'Autumn', 'Winter']),
        },
        {
          name: 'dealerNumber',
          label: 'Dealer number',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Quantities',
    schema: {
      fields: [
        {
          name: 'articlesQuantities',
          label: 'Articles and quantities',
          type: 'long-text',
          required: true,
        },
        { name: 'firstDelivery', label: 'First delivery', type: 'date' },
        {
          name: 'splitIntoMany',
          label: 'Split into how many drops',
          type: 'number',
          min: 1,
          max: 6,
        },
      ],
    },
  },
];
