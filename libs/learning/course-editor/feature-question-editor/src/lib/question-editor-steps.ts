import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Question editor” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Question',
    schema: {
      fields: [
        {
          name: 'question',
          label: 'Question',
          type: 'long-text',
          required: true,
        },
        {
          name: 'kind',
          label: 'Kind',
          type: 'choice',
          required: true,
          options: toOptions(['One answer', 'Several answers', 'Free text']),
        },
      ],
    },
  },
  {
    name: 'Answers',
    schema: {
      fields: [
        {
          name: 'answersOneEach',
          label: 'Answers, one for each line',
          type: 'long-text',
          required: true,
        },
        {
          name: 'rightOne',
          label: 'The right one',
          type: 'text',
          required: true,
        },
        { name: 'whyRight', label: 'Why it is right', type: 'long-text' },
      ],
    },
  },
];
