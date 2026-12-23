import { FormStep } from '@marketplace/core/forms/util';

/** What “Engage a vendor” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Engage a vendor',
    schema: {
      fields: [
        {
          name: 'vendorName',
          label: 'Vendor name',
          type: 'text',
          required: true,
        },
        {
          name: 'workBeDone',
          label: 'Work to be done',
          type: 'long-text',
          required: true,
        },
        {
          name: 'budgetAgreed',
          label: 'Budget agreed',
          type: 'number',
          min: 0,
          max: 10000000,
        },
        { name: 'wantedBy', label: 'Wanted by', type: 'date' },
      ],
    },
  },
];
