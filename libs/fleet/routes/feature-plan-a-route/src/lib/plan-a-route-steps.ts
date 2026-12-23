import { FormStep } from '@marketplace/core/forms/util';

/** What “Plan a route” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Plan a route',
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
