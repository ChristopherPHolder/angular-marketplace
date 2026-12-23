import { FormStep } from '@marketplace/core/forms/util';

/** What “Run a simulation” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Run',
    schema: {
      fields: [
        { name: 'ruleSet', label: 'Rule set', type: 'text', required: true },
        { name: 'from', label: 'From', type: 'date', required: true },
        { name: 'until', label: 'Until', type: 'date', required: true },
      ],
    },
  },
  {
    name: 'Sample',
    schema: {
      fields: [
        {
          name: 'shareCasesPercent',
          label: 'Share of cases in percent',
          type: 'number',
          min: 1,
          max: 100,
        },
        {
          name: 'compareCurrentRules',
          label: 'Compare with current rules',
          type: 'yes-no',
        },
      ],
    },
  },
];
