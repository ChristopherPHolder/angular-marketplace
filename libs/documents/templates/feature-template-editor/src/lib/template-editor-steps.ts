import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Template editor” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Template',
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
          name: 'whatItIs',
          label: 'What it is for',
          type: 'choice',
          required: true,
          options: toOptions([
            'A contract',
            'A letter',
            'A receipt',
            'A handover',
          ]),
        },
      ],
    },
  },
  {
    name: 'Text',
    schema: {
      fields: [
        {
          name: 'textBlanksCurly',
          label: 'Text with blanks in curly brackets',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
