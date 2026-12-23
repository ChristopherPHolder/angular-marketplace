import { FormStep } from '@marketplace/core/forms/util';

/** What “Test a mapping” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Test a mapping',
    schema: {
      fields: [
        { name: 'attribute', label: 'Attribute', type: 'text', required: true },
        {
          name: 'sampleValuesOne',
          label: 'Sample values, one per line',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
