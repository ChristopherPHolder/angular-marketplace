import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Preset editor” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Preset editor',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        { name: 'made', label: 'Made for', type: 'long-text' },
        {
          name: 'theme',
          label: 'Theme',
          type: 'choice',
          required: true,
          options: toOptions(['Harbour', 'Orchard', 'Ledger']),
        },
        {
          name: 'frame',
          label: 'Frame',
          type: 'choice',
          options: toOptions(['Classic', 'App', 'Magazine', 'Minimal']),
        },
      ],
    },
  },
];
