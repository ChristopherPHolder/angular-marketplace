import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Map buyer fields” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Map buyer fields',
    schema: {
      fields: [
        {
          name: 'costCentreField',
          label: 'Cost centre field',
          type: 'text',
          required: true,
        },
        { name: 'accountCodeField', label: 'Account code field', type: 'text' },
        {
          name: 'unitMeasureField',
          label: 'Unit of measure field',
          type: 'text',
        },
        {
          name: 'whenFieldEmpty',
          label: 'When a field is empty',
          type: 'choice',
          options: toOptions([
            'Send it empty',
            'Block the cart',
            'Use the unit default',
          ]),
        },
      ],
    },
  },
];
