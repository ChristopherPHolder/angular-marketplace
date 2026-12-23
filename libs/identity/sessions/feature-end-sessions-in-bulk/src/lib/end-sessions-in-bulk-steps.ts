import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “End sessions in bulk” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Whose',
    schema: {
      fields: [
        {
          name: 'who',
          label: 'Who',
          type: 'choice',
          required: true,
          options: toOptions([
            'Everyone',
            'Staff',
            'Sellers',
            'Listed accounts',
          ]),
        },
        {
          name: 'accountsIfListed',
          label: 'Accounts if listed',
          type: 'long-text',
        },
      ],
    },
  },
  {
    name: 'Why',
    schema: {
      fields: [
        { name: 'reason', label: 'Reason', type: 'long-text', required: true },
      ],
    },
  },
];
