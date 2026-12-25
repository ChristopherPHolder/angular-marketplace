import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { FeedbackStore } from '@marketplace/communication/feedback/data-access';

/** What people think of the market. */
export const routes = pagesOf(
  { domain: 'communication/feedback', store: FeedbackStore },
  [
    {
      page: 'ask',
      name: 'give-feedback',
      title: 'Give feedback',
      intro: 'What should we do better?',
      submit: 'Send it',
      done: 'Thank you. We read every one.',
      about: 'user',
      steps: [
        {
          name: 'Say it',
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
      ],
    },
  ],
);
