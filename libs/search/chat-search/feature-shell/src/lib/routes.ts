import { pagesOf } from '@marketplace/core/kinds/feature';
import { ChatSearchStore } from '@marketplace/search/chat-search/data-access';

/** Searching in a conversation. */
export const routes = pagesOf(
  { domain: 'search/chat-search', store: ChatSearchStore },
  [
    {
      page: 'ask',
      name: 'describe-what-you-want',
      title: 'Describe what you want',
      intro:
        'Write it the way you would say it to a friend. We turn it into a search.',
      submit: 'Look for it',
      done: 'We are looking. Here is what comes closest.',
      about: 'listing',
      steps: [
        {
          name: 'In your words',
          schema: {
            fields: [
              {
                name: 'areLooking',
                label: 'What are you looking for?',
                type: 'long-text',
                required: true,
              },
              { name: 'whatIsIt', label: 'What is it for?', type: 'text' },
              {
                name: 'shouldCostMost',
                label: 'What should it cost at most?',
                type: 'number',
                min: 0,
                max: 1000000,
              },
            ],
          },
        },
      ],
    },
  ],
);
