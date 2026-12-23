import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Add synonyms” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Words',
    schema: {
      fields: [
        {
          name: 'firstWord',
          label: 'First word',
          type: 'text',
          required: true,
        },
        {
          name: 'alsoWrittenAs',
          label: 'Also written as',
          type: 'long-text',
          required: true,
        },
        { name: 'worksBothWays', label: 'Works both ways', type: 'yes-no' },
      ],
    },
  },
  {
    name: 'Where',
    schema: {
      fields: [
        {
          name: 'language',
          label: 'Language',
          type: 'choice',
          required: true,
          options: toOptions(['English', 'German', 'French', 'Spanish']),
        },
      ],
    },
  },
];
