import { FormStep } from '@marketplace/core/forms/util';

/** What “Revise a target” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Target',
    schema: {
      fields: [
        {
          name: 'targetName',
          label: 'Target name',
          type: 'text',
          required: true,
        },
        {
          name: 'newValue',
          label: 'New value',
          type: 'number',
          required: true,
          min: 0,
          max: 1000000000,
        },
        { name: 'newEndDate', label: 'New end date', type: 'date' },
      ],
    },
  },
  {
    name: 'Why',
    schema: {
      fields: [
        {
          name: 'changed',
          label: 'What changed',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
