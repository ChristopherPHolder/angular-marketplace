import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Mask a column” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Mask a column',
    schema: {
      fields: [
        { name: 'dataset', label: 'Dataset', type: 'text', required: true },
        {
          name: 'columnName',
          label: 'Column name',
          type: 'text',
          required: true,
        },
        {
          name: 'maskAs',
          label: 'Mask as',
          type: 'choice',
          required: true,
          options: toOptions(['Hidden', 'Shortened', 'Scrambled']),
        },
        { name: 'whoMayStill', label: 'Who may still see it', type: 'text' },
      ],
    },
  },
];
