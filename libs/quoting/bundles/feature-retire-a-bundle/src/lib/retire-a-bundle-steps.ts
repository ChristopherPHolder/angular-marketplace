import { FormStep } from '@marketplace/core/forms/util';

/** What “Retire a bundle” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Retire a bundle',
    schema: {
      fields: [
        {
          name: 'bundleName',
          label: 'Bundle name',
          type: 'text',
          required: true,
        },
        { name: 'lastDay', label: 'Last day', type: 'date', required: true },
        {
          name: 'replacementBundle',
          label: 'Replacement bundle',
          type: 'text',
        },
      ],
    },
  },
];
