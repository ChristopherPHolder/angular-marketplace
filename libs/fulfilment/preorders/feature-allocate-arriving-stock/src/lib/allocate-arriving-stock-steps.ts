import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Allocate arriving stock” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Arrival',
    schema: {
      fields: [
        {
          name: 'itemNumber',
          label: 'Item number',
          type: 'text',
          required: true,
        },
        {
          name: 'piecesArrived',
          label: 'Pieces arrived',
          type: 'number',
          required: true,
          min: 0,
          max: 100000,
        },
      ],
    },
  },
  {
    name: 'Order',
    schema: {
      fields: [
        {
          name: 'serveFirst',
          label: 'Serve first',
          type: 'choice',
          required: true,
          options: toOptions([
            'Earliest orders',
            'Loyalty members',
            'Largest orders',
          ]),
        },
      ],
    },
  },
];
