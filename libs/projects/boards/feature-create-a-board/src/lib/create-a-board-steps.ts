import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Create a board” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Create a board',
    schema: {
      fields: [
        {
          name: 'boardName',
          label: 'Board name',
          type: 'text',
          required: true,
        },
        { name: 'team', label: 'Team', type: 'text', required: true },
        {
          name: 'columns',
          label: 'Columns',
          type: 'choice',
          options: toOptions(['Simple three', 'With review', 'Custom']),
        },
      ],
    },
  },
];
