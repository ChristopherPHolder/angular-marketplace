import { FormStep } from '@marketplace/core/forms/util';

/** What “Change pickup hours” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Point',
    schema: {
      fields: [
        {
          name: 'pointName',
          label: 'Point name',
          type: 'text',
          required: true,
        },
        { name: 'fromDay', label: 'From day', type: 'date', required: true },
      ],
    },
  },
  {
    name: 'Hours',
    schema: {
      fields: [
        { name: 'weekdays', label: 'Weekdays', type: 'text' },
        { name: 'saturday', label: 'Saturday', type: 'text' },
        { name: 'sunday', label: 'Sunday', type: 'text' },
      ],
    },
  },
];
