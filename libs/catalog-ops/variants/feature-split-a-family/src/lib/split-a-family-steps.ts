import { FormStep } from '@marketplace/core/forms/util';

/** What “Split a family” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Split a family',
    schema: {
      fields: [
        {
          name: 'familyName',
          label: 'Family name',
          type: 'text',
          required: true,
        },
        {
          name: 'productsMoveOne',
          label: 'Products to move, one per line',
          type: 'long-text',
          required: true,
        },
        {
          name: 'newFamilyName',
          label: 'New family name',
          type: 'text',
          required: true,
        },
      ],
    },
  },
];
