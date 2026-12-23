import { FormStep } from '@marketplace/core/forms/util';

/** What “Draft a peak plan” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Peak',
    schema: {
      fields: [
        {
          name: 'namePeak',
          label: 'Name of the peak',
          type: 'text',
          required: true,
        },
        { name: 'starts', label: 'Starts', type: 'date', required: true },
        { name: 'ends', label: 'Ends', type: 'date', required: true },
      ],
    },
  },
  {
    name: 'Volume',
    schema: {
      fields: [
        {
          name: 'ordersExpectedPer',
          label: 'Orders expected per day',
          type: 'number',
          required: true,
          min: 10,
          max: 1000000,
        },
        {
          name: 'extraStaffNeeded',
          label: 'Extra staff needed',
          type: 'number',
          min: 0,
          max: 1000,
        },
      ],
    },
  },
];
