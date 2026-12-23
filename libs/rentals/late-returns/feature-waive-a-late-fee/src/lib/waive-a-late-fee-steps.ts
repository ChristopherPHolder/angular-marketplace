import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Waive a late fee” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Waive a late fee',
    schema: {
      fields: [
        {
          name: 'lateRentalNumber',
          label: 'Late rental number',
          type: 'text',
          required: true,
        },
        {
          name: 'whyNoFee',
          label: 'Why no fee?',
          type: 'choice',
          required: true,
          options: toOptions([
            'Our mistake',
            'Illness',
            'Traffic or weather',
            'Loyal customer',
          ]),
        },
      ],
    },
  },
];
