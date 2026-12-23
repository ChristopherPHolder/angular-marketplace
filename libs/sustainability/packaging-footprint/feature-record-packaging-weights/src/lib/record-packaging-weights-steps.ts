import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Record packaging weights” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Record packaging weights',
    schema: {
      fields: [
        {
          name: 'material',
          label: 'Material',
          type: 'choice',
          required: true,
          options: toOptions([
            'Cardboard',
            'Plastic',
            'Glass',
            'Metal',
            'Wood',
          ]),
        },
        {
          name: 'kilogramsUsed',
          label: 'Kilograms used',
          type: 'number',
          required: true,
          min: 0,
          max: 10000000,
        },
        {
          name: 'quarterEnding',
          label: 'Quarter ending',
          type: 'date',
          required: true,
        },
      ],
    },
  },
];
