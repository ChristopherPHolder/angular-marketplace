import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { AudienceStore } from '@marketplace/live/audience/data-access';
import { QUESTION_VIEWS } from '@marketplace/entities/question/ui';

/** What viewers want to know. */
export const routes = pagesOf(
  {
    domain: 'live/audience',
    store: AudienceStore,
    views: QUESTION_VIEWS,
    isOnShow: true,
  },
  [
    {
      page: 'list',
      name: 'audience-questions',
      title: 'Audience questions',
      intro: 'Questions from viewers, the most wanted first.',
    },
    {
      page: 'ask',
      name: 'audience-vote',
      title: 'Audience vote',
      intro: 'Say what you want to see next.',
      submit: 'Send my vote',
      done: 'Your vote counts. The host shows the result soon.',
      steps: [
        {
          name: 'Vote',
          schema: {
            fields: [
              {
                name: 'shouldComeNext',
                label: 'What should come next?',
                type: 'choice',
                required: true,
                options: toOptions([
                  'A closer look',
                  'The next offer',
                  'Questions and answers',
                ]),
              },
              {
                name: 'tellHostSomething',
                label: 'Tell the host something',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
