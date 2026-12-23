import { FormStep } from '@marketplace/core/forms/util';

/** What “Add a duty rate” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Rate',
    schema: {
      fields: [
        { name: 'country', label: 'Country', type: 'text', required: true },
        { name: 'category', label: 'Category', type: 'text', required: true },
        {
          name: 'ratePercent',
          label: 'Rate in percent',
          type: 'number',
          required: true,
          min: 0,
          max: 200,
        },
      ],
    },
  },
  {
    name: 'Source',
    schema: {
      fields: [
        {
          name: 'validFrom',
          label: 'Valid from',
          type: 'date',
          required: true,
        },
        {
          name: 'whereComesFrom',
          label: 'Where it comes from',
          type: 'link',
          required: true,
        },
      ],
    },
  },
];
