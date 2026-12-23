import { FormStep } from '@marketplace/core/forms/util';

/** What “Charge for damage” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Charge for damage',
    schema: {
      fields: [
        {
          name: 'damageReportNumber',
          label: 'Damage report number',
          type: 'text',
          required: true,
        },
        {
          name: 'amountCharge',
          label: 'Amount to charge',
          type: 'number',
          required: true,
          min: 1,
          max: 100000,
        },
        {
          name: 'explanationRenter',
          label: 'Explanation for the renter',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
