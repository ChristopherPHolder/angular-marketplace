import { FormStep } from '@marketplace/core/forms/util';

/** What “Plan warehouse capacity” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Plan warehouse capacity',
    schema: {
      fields: [
        {
          name: 'warehouseName',
          label: 'Warehouse name',
          type: 'text',
          required: true,
        },
        { name: 'month', label: 'Month', type: 'date', required: true },
        {
          name: 'palletPlaces',
          label: 'Pallet places',
          type: 'number',
          min: 0,
          max: 100000,
        },
        {
          name: 'staffHoursWeek',
          label: 'Staff hours a week',
          type: 'number',
          min: 0,
          max: 10000,
        },
      ],
    },
  },
];
