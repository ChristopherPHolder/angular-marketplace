import { FormStep } from '@marketplace/core/forms/util';

/** What “Set visit durations” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set visit durations',
    schema: {
      fields: [
        {
          name: 'installation',
          label: 'Installation',
          type: 'number',
          min: 15,
          max: 600,
        },
        { name: 'repair', label: 'Repair', type: 'number', min: 15, max: 480 },
        {
          name: 'inspection',
          label: 'Inspection',
          type: 'number',
          min: 10,
          max: 240,
        },
      ],
    },
  },
];
