import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Add a calculated field” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Add a calculated field',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        {
          name: 'formula',
          label: 'Formula',
          type: 'long-text',
          required: true,
        },
        {
          name: 'shownAs',
          label: 'Shown as',
          type: 'choice',
          options: toOptions(['Number', 'Percent', 'Money']),
        },
      ],
    },
  },
];
