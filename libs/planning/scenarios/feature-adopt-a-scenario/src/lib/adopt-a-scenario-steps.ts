import { FormStep } from '@marketplace/core/forms/util';

/** What “Adopt a scenario” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Adopt a scenario',
    schema: {
      fields: [
        {
          name: 'nameScenario',
          label: 'Name of the scenario',
          type: 'text',
          required: true,
        },
        {
          name: 'whyThisOne',
          label: 'Why this one?',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
