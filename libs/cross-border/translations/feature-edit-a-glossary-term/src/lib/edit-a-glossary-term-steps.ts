import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Edit a glossary term” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Edit a glossary term',
    schema: {
      fields: [
        {
          name: 'originalWord',
          label: 'Original word',
          type: 'text',
          required: true,
        },
        {
          name: 'translation',
          label: 'Translation',
          type: 'text',
          required: true,
        },
        {
          name: 'language',
          label: 'Language',
          type: 'choice',
          required: true,
          options: toOptions([
            'German',
            'French',
            'Spanish',
            'Italian',
            'Polish',
          ]),
        },
        { name: 'note', label: 'Note', type: 'long-text' },
      ],
    },
  },
];
