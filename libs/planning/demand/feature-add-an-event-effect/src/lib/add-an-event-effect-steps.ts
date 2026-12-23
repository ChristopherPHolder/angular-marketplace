import { FormStep } from '@marketplace/core/forms/util';

/** What “Add an event effect” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Add an event effect',
    schema: {
      fields: [
        {
          name: 'eventName',
          label: 'Event name',
          type: 'text',
          required: true,
        },
        { name: 'starts', label: 'Starts', type: 'date', required: true },
        { name: 'ends', label: 'Ends', type: 'date', required: true },
        {
          name: 'liftPercent',
          label: 'Lift in percent',
          type: 'number',
          required: true,
          min: -90,
          max: 500,
        },
      ],
    },
  },
];
