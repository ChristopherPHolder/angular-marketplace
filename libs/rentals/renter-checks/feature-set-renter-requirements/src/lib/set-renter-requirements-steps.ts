import { FormStep } from '@marketplace/core/forms/util';

/** What “Set renter requirements” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set renter requirements',
    schema: {
      fields: [
        {
          name: 'youngestAge',
          label: 'Youngest age',
          type: 'number',
          min: 16,
          max: 99,
        },
        {
          name: 'yearsHoldingLicence',
          label: 'Years holding the licence',
          type: 'number',
          min: 0,
          max: 20,
        },
        {
          name: 'askProofAddress',
          label: 'Ask for proof of address',
          type: 'yes-no',
        },
      ],
    },
  },
];
