import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Promote a configuration” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Change',
    schema: {
      fields: [
        {
          name: 'releaseName',
          label: 'Release name',
          type: 'text',
          required: true,
        },
        {
          name: 'target',
          label: 'Target',
          type: 'choice',
          required: true,
          options: toOptions(['Staging', 'Production']),
        },
      ],
    },
  },
  {
    name: 'Safety',
    schema: {
      fields: [
        {
          name: 'wasTested',
          label: 'What was tested',
          type: 'long-text',
          required: true,
        },
        {
          name: 'rollBackAutomatically',
          label: 'Roll back automatically on errors',
          type: 'yes-no',
        },
      ],
    },
  },
];
