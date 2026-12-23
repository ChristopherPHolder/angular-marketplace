import { FormStep } from '@marketplace/core/forms/util';

/** What “Simulate sourcing” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Simulate sourcing',
    schema: {
      fields: [
        {
          name: 'sourcingRule',
          label: 'Sourcing rule',
          type: 'text',
          required: true,
        },
        { name: 'from', label: 'From', type: 'date', required: true },
        { name: 'until', label: 'Until', type: 'date', required: true },
      ],
    },
  },
];
