import { FormStep } from '@marketplace/core/forms/util';

/** What “Split an award” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Split an award',
    schema: {
      fields: [
        {
          name: 'eventName',
          label: 'Event name',
          type: 'text',
          required: true,
        },
        {
          name: 'firstSupplier',
          label: 'First supplier',
          type: 'text',
          required: true,
        },
        {
          name: 'sharePercent',
          label: 'Share in percent',
          type: 'number',
          required: true,
          min: 1,
          max: 99,
        },
        {
          name: 'secondSupplier',
          label: 'Second supplier',
          type: 'text',
          required: true,
        },
      ],
    },
  },
];
