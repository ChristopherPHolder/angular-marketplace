import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Build an order grid” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Article',
    schema: {
      fields: [
        {
          name: 'articleNumber',
          label: 'Article number',
          type: 'text',
          required: true,
        },
        {
          name: 'across',
          label: 'Across',
          type: 'choice',
          required: true,
          options: toOptions(['Sizes', 'Colours', 'Lengths']),
        },
        {
          name: 'down',
          label: 'Down',
          type: 'choice',
          required: true,
          options: toOptions(['Colours', 'Widths', 'Materials']),
        },
      ],
    },
  },
  {
    name: 'Rules',
    schema: {
      fields: [
        {
          name: 'smallestQuantityPer',
          label: 'Smallest quantity per cell',
          type: 'number',
          min: 0,
          max: 1000,
        },
        {
          name: 'orderFullCartons',
          label: 'Order in full cartons only',
          type: 'yes-no',
        },
      ],
    },
  },
];
