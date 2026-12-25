import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { RobotsStore } from '@marketplace/automation/robots/data-access';
import { WORKFLOW_VIEWS } from '@marketplace/entities/workflow/ui';

/** Assistants that answer and sort for you. */
export const routes = pagesOf(
  {
    domain: 'automation/robots',
    access: 'permission',
    store: RobotsStore,
    views: WORKFLOW_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'assistants-at-work',
      title: 'Assistants at work',
      intro:
        'What each assistant did today, and what it passed on to a person.',
    },
    {
      page: 'ask',
      name: 'assistant-setup',
      title: 'Assistant setup',
      intro: 'What it may do on its own, and when it asks you.',
      submit: 'Save the assistant',
      done: 'It is saved. It starts when you turn it on.',
      steps: [
        {
          name: 'Job',
          schema: {
            fields: [
              {
                name: 'nameAssistant',
                label: 'Name of the assistant',
                type: 'text',
                required: true,
              },
              {
                name: 'should',
                label: 'What should it do?',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Limits',
          schema: {
            fields: [
              {
                name: 'mayAnswerBuyers',
                label: 'May answer buyers on its own',
                type: 'yes-no',
              },
              {
                name: 'mostMoneyMay',
                label: 'Most money it may give back',
                type: 'number',
                min: 0,
                max: 500,
              },
              {
                name: 'handOverWhen',
                label: 'Hand over when',
                type: 'choice',
                required: true,
                options: toOptions([
                  'It is unsure',
                  'Somebody is upset',
                  'Money is involved',
                ]),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'ask',
      name: 'try-the-assistant',
      title: 'Try the assistant',
      intro: 'Write what a buyer might write, and see what it says.',
      submit: 'Ask it',
      done: 'This is what it would answer. Nothing was sent.',
      steps: [
        {
          name: 'Your question',
          schema: {
            fields: [
              {
                name: 'wouldAsk',
                label: 'What would you ask?',
                type: 'long-text',
                required: true,
              },
              {
                name: 'speakLike',
                label: 'Speak like a',
                type: 'choice',
                options: toOptions([
                  'First time buyer',
                  'Regular',
                  'Unhappy buyer',
                ]),
              },
            ],
          },
        },
      ],
    },
  ],
);
