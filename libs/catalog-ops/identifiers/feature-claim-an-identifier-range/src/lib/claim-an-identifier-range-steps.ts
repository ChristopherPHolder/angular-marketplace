import { FormStep } from '@marketplace/core/forms/util';

/** What “Claim an identifier range” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Claim an identifier range',
    schema: {
      fields: [
        {
          name: 'companyPrefix',
          label: 'Company prefix',
          type: 'text',
          required: true,
        },
        {
          name: 'firstNumber',
          label: 'First number',
          type: 'text',
          required: true,
        },
        {
          name: 'lastNumber',
          label: 'Last number',
          type: 'text',
          required: true,
        },
        { name: 'proofLink', label: 'Proof link', type: 'link' },
      ],
    },
  },
];
