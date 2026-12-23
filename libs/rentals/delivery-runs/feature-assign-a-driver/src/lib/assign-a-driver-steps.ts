import { FormStep } from '@marketplace/core/forms/util';

/** What “Assign a driver” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Assign a driver',
    schema: {
      fields: [
        { name: 'runName', label: 'Run name', type: 'text', required: true },
        { name: 'driver', label: 'Driver', type: 'text', required: true },
        { name: 'vehiclePlate', label: 'Vehicle plate', type: 'text' },
      ],
    },
  },
];
