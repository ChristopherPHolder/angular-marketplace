import { FormStep } from '@marketplace/core/forms/util';

/** What “Sign off an installation” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Sign off an installation',
    schema: {
      fields: [
        {
          name: 'jobNumber',
          label: 'Job number',
          type: 'text',
          required: true,
        },
        {
          name: 'nameCustomer',
          label: 'Name of the customer',
          type: 'text',
          required: true,
        },
        {
          name: 'worksAsAgreed',
          label: 'Works as agreed',
          type: 'yes-no',
          required: true,
        },
        { name: 'remarks', label: 'Remarks', type: 'long-text' },
      ],
    },
  },
];
