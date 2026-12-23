import { FormStep } from '@marketplace/core/forms/util';

/** What “Swap technicians” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Swap technicians',
    schema: {
      fields: [
        {
          name: 'firstTechnician',
          label: 'First technician',
          type: 'text',
          required: true,
        },
        {
          name: 'secondTechnician',
          label: 'Second technician',
          type: 'text',
          required: true,
        },
        {
          name: 'dayAffected',
          label: 'Day affected',
          type: 'date',
          required: true,
        },
      ],
    },
  },
];
