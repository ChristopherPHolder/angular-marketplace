import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Add a signal” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Signal',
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
          name: 'comesFrom',
          label: 'Comes from',
          type: 'choice',
          required: true,
          options: toOptions(['Views', 'Searches', 'Purchases', 'Saved items']),
        },
      ],
    },
  },
  {
    name: 'Care',
    schema: {
      fields: [
        {
          name: 'used',
          label: 'What it is used for',
          type: 'long-text',
          required: true,
        },
        {
          name: 'keepManyDays',
          label: 'Keep for how many days',
          type: 'number',
          min: 1,
          max: 730,
        },
      ],
    },
  },
];
