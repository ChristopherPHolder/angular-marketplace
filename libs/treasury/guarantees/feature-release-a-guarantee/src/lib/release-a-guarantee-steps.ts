import { FormStep } from '@marketplace/core/forms/util';

/** What “Release a guarantee” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Release a guarantee',
    schema: {
      fields: [
        {
          name: 'guaranteeNumber',
          label: 'Guarantee number',
          type: 'text',
          required: true,
        },
        {
          name: 'obligationFulfilled',
          label: 'Obligation fulfilled',
          type: 'yes-no',
          required: true,
        },
        {
          name: 'beneficiarysConfirmationLink',
          label: 'Beneficiary’s confirmation link',
          type: 'link',
        },
      ],
    },
  },
];
