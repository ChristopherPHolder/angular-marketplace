import { FormStep } from '@marketplace/core/forms/util';

/** What “Set a listing fee” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set a listing fee',
    schema: {
      fields: [
        {
          name: 'feePerListing',
          label: 'Fee per listing in euro',
          type: 'number',
          min: 0,
          max: 100,
        },
        {
          name: 'freeListingsEach',
          label: 'Free listings each month',
          type: 'number',
          min: 0,
          max: 1000,
        },
        {
          name: 'waiveNewSellers',
          label: 'Waive for new sellers',
          type: 'yes-no',
        },
        {
          name: 'chargeAgainRenewal',
          label: 'Charge again on renewal',
          type: 'yes-no',
        },
      ],
    },
  },
];
