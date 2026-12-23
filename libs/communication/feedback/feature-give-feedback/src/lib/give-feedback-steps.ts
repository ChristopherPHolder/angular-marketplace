import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Give feedback” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Give feedback',
    schema: {
      fields: [
        {
          name: 'likeHere',
          label: 'How do you like it here?',
          type: 'choice',
          required: true,
          options: toOptions(['Very much', 'It is fine', 'Not really']),
        },
        {
          name: 'shouldBeBetter',
          label: 'What should be better?',
          type: 'long-text',
        },
        {
          name: 'mayWriteBack',
          label: 'You may write back to me',
          type: 'yes-no',
        },
      ],
    },
  },
];
