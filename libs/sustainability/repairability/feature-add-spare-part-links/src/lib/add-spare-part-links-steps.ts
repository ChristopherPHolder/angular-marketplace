import { FormStep } from '@marketplace/core/forms/util';

/** What “Add spare part links” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Add spare part links',
    schema: {
      fields: [
        {
          name: 'repairableProduct',
          label: 'Repairable product',
          type: 'text',
          required: true,
        },
        { name: 'partName', label: 'Part name', type: 'text', required: true },
        {
          name: 'shopAddress',
          label: 'Shop address',
          type: 'link',
          required: true,
        },
      ],
    },
  },
];
