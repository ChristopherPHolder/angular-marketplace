import { FormStep } from '@marketplace/core/forms/util';

/** What “Assign packaging rules” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Assign packaging rules',
    schema: {
      fields: [
        {
          name: 'fillLeastPercent',
          label: 'Fill at least percent of the box',
          type: 'number',
          min: 10,
          max: 100,
        },
        {
          name: 'usePaddedBags',
          label: 'Use padded bags under grams',
          type: 'number',
          min: 0,
          max: 5000,
        },
        {
          name: 'fragileGoodsAlways',
          label: 'Fragile goods always boxed',
          type: 'yes-no',
        },
      ],
    },
  },
];
