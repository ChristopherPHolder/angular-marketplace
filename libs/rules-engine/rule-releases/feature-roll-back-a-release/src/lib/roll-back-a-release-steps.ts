import { FormStep } from '@marketplace/core/forms/util';

/** What “Roll back a release” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Roll back a release',
    schema: {
      fields: [
        {
          name: 'releaseName',
          label: 'Release name',
          type: 'text',
          required: true,
        },
        {
          name: 'wentWrong',
          label: 'What went wrong',
          type: 'long-text',
          required: true,
        },
        { name: 'tellTeam', label: 'Tell the team', type: 'yes-no' },
      ],
    },
  },
];
