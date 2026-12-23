import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Footprint calculator” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Your purchase',
    schema: {
      fields: [
        {
          name: 'kindThing',
          label: 'Kind of thing',
          type: 'choice',
          required: true,
          options: toOptions([
            'Furniture',
            'Bicycle',
            'Electronics',
            'Clothing',
          ]),
        },
        {
          name: 'distanceKilometres',
          label: 'Distance in kilometres',
          type: 'number',
          required: true,
          min: 0,
          max: 20000,
        },
        { name: 'boughtUsed', label: 'Bought used', type: 'yes-no' },
      ],
    },
  },
  {
    name: 'Where to',
    schema: {
      fields: [
        { name: 'email', label: 'Your email', type: 'email', required: true },
      ],
    },
  },
];
