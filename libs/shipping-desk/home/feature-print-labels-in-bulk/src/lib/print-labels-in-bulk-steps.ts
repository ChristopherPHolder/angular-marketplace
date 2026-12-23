import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Print labels in bulk” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Which',
    schema: {
      fields: [
        {
          name: 'readyBefore',
          label: 'Ready before',
          type: 'date',
          required: true,
        },
        { name: 'carrier', label: 'Carrier', type: 'text' },
      ],
    },
  },
  {
    name: 'Paper',
    schema: {
      fields: [
        {
          name: 'paper',
          label: 'Paper',
          type: 'choice',
          required: true,
          options: toOptions(['Thermal roll', 'A4 four to a sheet']),
        },
        {
          name: 'includePackingSlips',
          label: 'Include packing slips',
          type: 'yes-no',
        },
      ],
    },
  },
];
