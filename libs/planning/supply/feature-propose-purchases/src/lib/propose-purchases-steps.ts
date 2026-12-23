import { FormStep } from '@marketplace/core/forms/util';

/** What “Propose purchases” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Propose purchases',
    schema: {
      fields: [
        {
          name: 'weeksCover',
          label: 'Weeks to cover',
          type: 'number',
          required: true,
          min: 1,
          max: 52,
        },
        { name: 'supplierInclude', label: 'Supplier to include', type: 'text' },
        {
          name: 'respectMinimumOrder',
          label: 'Respect minimum order',
          type: 'yes-no',
        },
      ],
    },
  },
];
