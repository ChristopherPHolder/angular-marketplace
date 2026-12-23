import { FormStep } from '@marketplace/core/forms/util';

/** What “Set maintenance buffers” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set maintenance buffers',
    schema: {
      fields: [
        {
          name: 'hoursFreeAfter',
          label: 'Hours free after a return',
          type: 'number',
          min: 0,
          max: 72,
        },
        {
          name: 'fullServiceAfter',
          label: 'Full service after how many rentals',
          type: 'number',
          min: 1,
          max: 200,
        },
        {
          name: 'blockWeekendsService',
          label: 'Block weekends for service',
          type: 'yes-no',
        },
      ],
    },
  },
];
