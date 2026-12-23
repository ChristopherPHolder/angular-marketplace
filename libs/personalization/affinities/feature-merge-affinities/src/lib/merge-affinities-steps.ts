import { FormStep } from '@marketplace/core/forms/util';

/** What “Merge affinities” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Merge affinities',
    schema: {
      fields: [
        { name: 'keep', label: 'Keep', type: 'text', required: true },
        {
          name: 'foldInto',
          label: 'Fold into it',
          type: 'text',
          required: true,
        },
        { name: 'noteTeam', label: 'Note for the team', type: 'long-text' },
      ],
    },
  },
];
