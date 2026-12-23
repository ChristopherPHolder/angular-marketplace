import { FormStep } from '@marketplace/core/forms/util';

/** What “Request a skill” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Request a skill',
    schema: {
      fields: [
        {
          name: 'skillNeeded',
          label: 'Skill needed',
          type: 'text',
          required: true,
        },
        {
          name: 'whichProject',
          label: 'For which project?',
          type: 'text',
          required: true,
        },
        { name: 'fromWhen', label: 'From when', type: 'date' },
        {
          name: 'manyWeeks',
          label: 'For how many weeks',
          type: 'number',
          min: 1,
          max: 52,
        },
      ],
    },
  },
];
