import { FormStep } from '@marketplace/core/forms/util';

/** What “Send to a liquidator” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Lot',
    schema: {
      fields: [
        { name: 'lotName', label: 'Lot name', type: 'text', required: true },
        {
          name: 'liquidator',
          label: 'Liquidator',
          type: 'text',
          required: true,
        },
        {
          name: 'lowestPriceAccepted',
          label: 'Lowest price accepted',
          type: 'number',
          min: 0,
          max: 1000000,
        },
      ],
    },
  },
  {
    name: 'Pickup',
    schema: {
      fields: [{ name: 'collect', label: 'Collect on', type: 'date' }],
    },
  },
];
