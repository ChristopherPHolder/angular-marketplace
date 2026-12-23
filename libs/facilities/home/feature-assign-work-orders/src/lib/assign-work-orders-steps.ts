import { FormStep } from '@marketplace/core/forms/util';

/** What “Assign work orders” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Assign work orders',
    schema: {
      fields: [
        {
          name: 'workOrderNumbers',
          label: 'Work order numbers',
          type: 'long-text',
          required: true,
        },
        {
          name: 'technician',
          label: 'Technician',
          type: 'text',
          required: true,
        },
        { name: 'doneBy', label: 'Done by', type: 'date' },
      ],
    },
  },
];
