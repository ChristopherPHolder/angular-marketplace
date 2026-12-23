import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Pair products” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Pair',
    schema: {
      fields: [
        {
          name: 'itemLooked',
          label: 'Item looked at',
          type: 'text',
          required: true,
        },
        {
          name: 'itemSuggested',
          label: 'Item suggested',
          type: 'text',
          required: true,
        },
        { name: 'bothDirections', label: 'Both directions', type: 'yes-no' },
      ],
    },
  },
  {
    name: 'Shown',
    schema: {
      fields: [
        {
          name: 'where',
          label: 'Where',
          type: 'choice',
          required: true,
          options: toOptions(['Listing page', 'Bag', 'Checkout']),
        },
        {
          name: 'labelAboveSuggestion',
          label: 'Label above the suggestion',
          type: 'text',
        },
      ],
    },
  },
];
