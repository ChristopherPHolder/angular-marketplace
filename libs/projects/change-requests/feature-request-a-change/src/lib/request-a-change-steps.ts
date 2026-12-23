import { FormStep } from '@marketplace/core/forms/util';

/** What “Request a change” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Change',
    schema: {
      fields: [
        {
          name: 'affectedProject',
          label: 'Affected project',
          type: 'text',
          required: true,
        },
        {
          name: 'shouldChange',
          label: 'What should change?',
          type: 'long-text',
          required: true,
        },
        {
          name: 'whyNow',
          label: 'Why now?',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Effect',
    schema: {
      fields: [
        {
          name: 'extraDays',
          label: 'Extra days',
          type: 'number',
          min: 0,
          max: 365,
        },
        {
          name: 'extraCost',
          label: 'Extra cost',
          type: 'number',
          min: 0,
          max: 10000000,
        },
      ],
    },
  },
];
