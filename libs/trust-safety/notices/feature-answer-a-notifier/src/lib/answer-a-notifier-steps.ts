import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Answer a notifier” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Answer',
    schema: {
      fields: [
        {
          name: 'noticeNumber',
          label: 'Notice number',
          type: 'text',
          required: true,
        },
        {
          name: 'weDid',
          label: 'What we did',
          type: 'choice',
          required: true,
          options: toOptions(['Removed', 'Restricted', 'Left online']),
        },
      ],
    },
  },
  {
    name: 'Wording',
    schema: {
      fields: [
        {
          name: 'explanation',
          label: 'Explanation',
          type: 'long-text',
          required: true,
        },
        {
          name: 'includeAppeal',
          label: 'Include how to appeal',
          type: 'yes-no',
        },
      ],
    },
  },
];
