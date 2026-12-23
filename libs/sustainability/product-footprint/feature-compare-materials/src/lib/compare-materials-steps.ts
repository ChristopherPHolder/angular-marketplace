import { FormStep } from '@marketplace/core/forms/util';

/** What “Compare materials” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Compare materials',
    schema: {
      fields: [
        {
          name: 'currentMaterial',
          label: 'Current material',
          type: 'text',
          required: true,
        },
        {
          name: 'alternativeMaterial',
          label: 'Alternative material',
          type: 'text',
          required: true,
        },
        {
          name: 'weightGrams',
          label: 'Weight in grams',
          type: 'number',
          min: 1,
          max: 1000000,
        },
      ],
    },
  },
];
