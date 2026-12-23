import { FormStep } from '@marketplace/core/forms/util';

/** What “Swap an asset” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Swap an asset',
    schema: {
      fields: [
        {
          name: 'agreementNumber',
          label: 'Agreement number',
          type: 'text',
          required: true,
        },
        {
          name: 'assetReturn',
          label: 'Asset to return',
          type: 'text',
          required: true,
        },
        {
          name: 'replacementWanted',
          label: 'Replacement wanted',
          type: 'text',
          required: true,
        },
        { name: 'preferredDay', label: 'Preferred day', type: 'date' },
      ],
    },
  },
];
