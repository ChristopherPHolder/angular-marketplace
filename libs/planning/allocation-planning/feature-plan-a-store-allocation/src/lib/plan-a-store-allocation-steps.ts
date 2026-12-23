import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Plan a store allocation” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Plan a store allocation',
    schema: {
      fields: [
        {
          name: 'itemAllocate',
          label: 'Item to allocate',
          type: 'text',
          required: true,
        },
        {
          name: 'unitsAvailable',
          label: 'Units available',
          type: 'number',
          required: true,
          min: 1,
          max: 1000000,
        },
        {
          name: 'shareBy',
          label: 'Share by',
          type: 'choice',
          options: toOptions(['Past sales', 'Equal parts', 'Shop size']),
        },
      ],
    },
  },
];
