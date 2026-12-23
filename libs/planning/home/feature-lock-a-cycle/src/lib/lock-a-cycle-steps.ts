import { FormStep } from '@marketplace/core/forms/util';

/** What “Lock a cycle” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Lock a cycle',
    schema: {
      fields: [
        {
          name: 'cycleName',
          label: 'Cycle name',
          type: 'text',
          required: true,
        },
        { name: 'noteTeams', label: 'Note to the teams', type: 'long-text' },
        {
          name: 'iHaveChecked',
          label: 'I have checked the open points',
          type: 'yes-no',
          required: true,
        },
      ],
    },
  },
];
