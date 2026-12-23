import { FormStep } from '@marketplace/core/forms/util';

/** What “Archive projects” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Archive projects',
    schema: {
      fields: [
        {
          name: 'projectNames',
          label: 'Project names',
          type: 'long-text',
          required: true,
        },
        {
          name: 'keepTheirTasks',
          label: 'Keep their tasks readable',
          type: 'yes-no',
        },
      ],
    },
  },
];
