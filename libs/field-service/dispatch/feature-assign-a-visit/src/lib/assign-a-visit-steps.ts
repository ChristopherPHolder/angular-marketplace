import { FormStep } from '@marketplace/core/forms/util';

/** What “Assign a visit” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Assign a visit',
    schema: {
      fields: [
        {
          name: 'visitReference',
          label: 'Visit reference',
          type: 'text',
          required: true,
        },
        {
          name: 'technicianChosen',
          label: 'Technician chosen',
          type: 'text',
          required: true,
        },
        { name: 'arrivalTime', label: 'Arrival time', type: 'time' },
      ],
    },
  },
];
