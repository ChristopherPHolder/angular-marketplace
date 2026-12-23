import { FormStep } from '@marketplace/core/forms/util';

/** What “Schedule a delivery run” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Schedule a delivery run',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        { name: 'startsAt', label: 'Leaves', type: 'date', required: true },
        {
          name: 'distance',
          label: 'Distance',
          type: 'number',
          required: true,
          min: 0,
        },
      ],
    },
  },
];
