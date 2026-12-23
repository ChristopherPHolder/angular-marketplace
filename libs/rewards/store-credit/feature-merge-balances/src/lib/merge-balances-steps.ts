import { FormStep } from '@marketplace/core/forms/util';

/** What “Merge balances” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Merge balances',
    schema: {
      fields: [
        {
          name: 'keepThisAccount',
          label: 'Keep this account',
          type: 'text',
          required: true,
        },
        {
          name: 'moveFromThis',
          label: 'Move from this account',
          type: 'text',
          required: true,
        },
        { name: 'holderAgreed', label: 'The holder agreed', type: 'yes-no' },
      ],
    },
  },
];
