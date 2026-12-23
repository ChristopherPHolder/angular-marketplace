import { FormStep } from '@marketplace/core/forms/util';

/** What “Compare two roles” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Compare two roles',
    schema: {
      fields: [
        {
          name: 'firstRole',
          label: 'First role',
          type: 'text',
          required: true,
        },
        {
          name: 'secondRole',
          label: 'Second role',
          type: 'text',
          required: true,
        },
        {
          name: 'onlyShowDifferences',
          label: 'Only show differences',
          type: 'yes-no',
        },
      ],
    },
  },
];
