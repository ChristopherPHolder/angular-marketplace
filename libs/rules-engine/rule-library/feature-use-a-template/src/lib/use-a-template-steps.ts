import { FormStep } from '@marketplace/core/forms/util';

/** What “Use a template” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Use',
    schema: {
      fields: [
        {
          name: 'templateName',
          label: 'Template name',
          type: 'text',
          required: true,
        },
        {
          name: 'newRuleSet',
          label: 'New rule set name',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Blanks',
    schema: {
      fields: [
        {
          name: 'thresholdValue',
          label: 'Threshold value',
          type: 'number',
          min: 0,
          max: 1000000,
        },
        { name: 'market', label: 'Market', type: 'text' },
      ],
    },
  },
];
