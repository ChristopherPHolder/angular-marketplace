import { FormStep } from '@marketplace/core/forms/util';

/** What “Record a repayment plan” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Record a repayment plan',
    schema: {
      fields: [
        {
          name: 'debtorName',
          label: 'Debtor name',
          type: 'text',
          required: true,
        },
        {
          name: 'monthlyInstalment',
          label: 'Monthly instalment',
          type: 'number',
          required: true,
          min: 1,
          max: 1000000,
        },
        {
          name: 'firstPayment',
          label: 'First payment on',
          type: 'date',
          required: true,
        },
        {
          name: 'numberInstalments',
          label: 'Number of instalments',
          type: 'number',
          required: true,
          min: 1,
          max: 120,
        },
      ],
    },
  },
];
