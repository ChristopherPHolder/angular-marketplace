import { FormStep } from '@marketplace/core/forms/util';

/** What “Simulate new rates” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Simulate new rates',
    schema: {
      fields: [
        {
          name: 'rateCardName',
          label: 'Rate card name',
          type: 'text',
          required: true,
        },
        {
          name: 'monthParcels',
          label: 'Month of parcels',
          type: 'date',
          required: true,
        },
        {
          name: 'includeSurcharges',
          label: 'Include surcharges',
          type: 'yes-no',
        },
      ],
    },
  },
];
