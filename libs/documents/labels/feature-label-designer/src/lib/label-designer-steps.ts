import { FormStep } from '@marketplace/core/forms/util';

/** What “Label designer” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Size',
    schema: {
      fields: [
        {
          name: 'nameLayout',
          label: 'Name of the layout',
          type: 'text',
          required: true,
        },
        {
          name: 'widthMm',
          label: 'Width in mm',
          type: 'number',
          required: true,
          min: 10,
          max: 210,
        },
        {
          name: 'heightMm',
          label: 'Height in mm',
          type: 'number',
          required: true,
          min: 10,
          max: 297,
        },
      ],
    },
  },
  {
    name: 'On it',
    schema: {
      fields: [
        { name: 'showTitle', label: 'Show the title', type: 'yes-no' },
        { name: 'showNumber', label: 'Show the number', type: 'yes-no' },
        { name: 'showBarCode', label: 'Show a bar code', type: 'yes-no' },
        { name: 'extraLine', label: 'Extra line', type: 'text' },
      ],
    },
  },
];
