import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Change packing rules” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Change packing rules',
    schema: {
      fields: [
        {
          name: 'palletHeightCentimetres',
          label: 'Pallet height in centimetres',
          type: 'number',
          min: 40,
          max: 250,
        },
        {
          name: 'mixedPalletsAllowed',
          label: 'Mixed pallets allowed',
          type: 'yes-no',
        },
        {
          name: 'labelsEachCarton',
          label: 'Labels on each carton',
          type: 'yes-no',
        },
        {
          name: 'preferredMaterial',
          label: 'Preferred material',
          type: 'choice',
          options: toOptions(['Cardboard', 'Reusable crates', 'No preference']),
        },
      ],
    },
  },
];
