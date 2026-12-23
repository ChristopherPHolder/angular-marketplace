import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Order options at checkout” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Order options at checkout',
    schema: {
      fields: [
        {
          name: 'firstChoice',
          label: 'First choice',
          type: 'choice',
          required: true,
          options: toOptions(['Cheapest', 'Fastest', 'Pickup', 'Greenest']),
        },
        {
          name: 'secondChoice',
          label: 'Second choice',
          type: 'choice',
          options: toOptions(['Cheapest', 'Fastest', 'Pickup', 'Greenest']),
        },
        {
          name: 'preselectFirst',
          label: 'Preselect the first',
          type: 'yes-no',
        },
      ],
    },
  },
];
