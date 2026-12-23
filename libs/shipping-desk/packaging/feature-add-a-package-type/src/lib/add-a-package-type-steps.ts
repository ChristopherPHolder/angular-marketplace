import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Add a package type” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Package',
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
          name: 'kind',
          label: 'Kind',
          type: 'choice',
          required: true,
          options: toOptions(['Box', 'Padded bag', 'Tube', 'Pallet']),
        },
      ],
    },
  },
  {
    name: 'Size',
    schema: {
      fields: [
        {
          name: 'lengthCentimetres',
          label: 'Length in centimetres',
          type: 'number',
          required: true,
          min: 1,
          max: 300,
        },
        {
          name: 'widthCentimetres',
          label: 'Width in centimetres',
          type: 'number',
          required: true,
          min: 1,
          max: 300,
        },
        {
          name: 'heightCentimetres',
          label: 'Height in centimetres',
          type: 'number',
          required: true,
          min: 1,
          max: 300,
        },
      ],
    },
  },
];
