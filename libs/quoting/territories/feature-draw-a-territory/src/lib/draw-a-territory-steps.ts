import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Draw a territory” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Draw a territory',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        { name: 'owner', label: 'Owner', type: 'text', required: true },
        {
          name: 'coveredBy',
          label: 'Covered by',
          type: 'choice',
          options: toOptions(['Region', 'Industry', 'Account size']),
        },
        { name: 'description', label: 'Description', type: 'long-text' },
      ],
    },
  },
];
