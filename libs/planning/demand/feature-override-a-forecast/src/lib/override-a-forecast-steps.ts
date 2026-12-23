import { FormStep } from '@marketplace/core/forms/util';

/** What “Override a forecast” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Override a forecast',
    schema: {
      fields: [
        {
          name: 'itemNumber',
          label: 'Item number',
          type: 'text',
          required: true,
        },
        {
          name: 'weekOverride',
          label: 'Week of the override',
          type: 'date',
          required: true,
        },
        {
          name: 'expectedUnits',
          label: 'Expected units',
          type: 'number',
          required: true,
          min: 0,
          max: 1000000,
        },
        { name: 'why', label: 'Why?', type: 'long-text', required: true },
      ],
    },
  },
];
