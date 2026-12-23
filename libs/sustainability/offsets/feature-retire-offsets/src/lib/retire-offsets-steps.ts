import { FormStep } from '@marketplace/core/forms/util';

/** What “Retire offsets” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Retire offsets',
    schema: {
      fields: [
        {
          name: 'certificateSerial',
          label: 'Certificate serial',
          type: 'text',
          required: true,
        },
        {
          name: 'tonnesRetired',
          label: 'Tonnes retired',
          type: 'number',
          required: true,
          min: 1,
          max: 1000000,
        },
        {
          name: 'againstWhichYear',
          label: 'Against which year',
          type: 'number',
          required: true,
          min: 2000,
          max: 2100,
        },
      ],
    },
  },
];
