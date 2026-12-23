import { FormStep } from '@marketplace/core/forms/util';

/** What “Agree a commission” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Agree a commission',
    schema: {
      fields: [
        {
          name: 'insurerName',
          label: 'Insurer name',
          type: 'text',
          required: true,
        },
        {
          name: 'ratePercent',
          label: 'Rate in percent',
          type: 'number',
          required: true,
          min: 0,
          max: 50,
        },
        { name: 'from', label: 'From', type: 'date', required: true },
        {
          name: 'clawBackCancellation',
          label: 'Claw back on cancellation',
          type: 'yes-no',
        },
      ],
    },
  },
];
