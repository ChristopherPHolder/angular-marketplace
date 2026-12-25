import { SELLER_VIEWS } from '@marketplace/entities/seller/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/seller-success/home/data-access';
import { TASK_VIEWS } from '@marketplace/entities/task/ui';

/** What a seller should do to do well. */
export const routes = pagesOf(
  {
    domain: 'seller-success/home',
    access: 'signed-in',
    store: HomeStore,
    views: TASK_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'seller-tasks',
      title: 'Seller tasks',
      intro: 'Things to do, the most urgent first.',
    },
    {
      page: 'detail',
      name: 'seller-task',
      title: 'Seller task',
    },
    {
      page: 'ask',
      name: 'ask-for-help-with-a-task',
      title: 'Ask for help with a task',
      intro: 'Stuck? Tell us where.',
      submit: 'Ask for help',
      done: 'A coach will answer you.',
      steps: [
        {
          name: 'Help',
          schema: {
            fields: [
              {
                name: 'taskName',
                label: 'Task name',
                type: 'text',
                required: true,
              },
              {
                name: 'whereAreStuck',
                label: 'Where are you stuck?',
                type: 'long-text',
                required: true,
              },
              {
                name: 'bestTimeCall',
                label: 'Best time to call',
                type: 'time',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'seller-today',
      title: 'Seller today',
      intro: 'Your shop at a glance and what needs you.',
      views: SELLER_VIEWS,
      all: 'sellers',
      notes: [
        { heading: 'Small steps', text: 'One fixed listing a day adds up.' },
      ],
    },
    {
      page: 'settings',
      name: 'set-selling-goals',
      title: 'Set selling goals',
      intro: 'Say what you want to reach this month.',
      submit: 'Save my goals',
      done: 'Saved. We track them for you.',
      steps: [
        {
          name: 'Goals',
          schema: {
            fields: [
              {
                name: 'salesGoal',
                label: 'Sales goal',
                type: 'number',
                required: true,
                min: 0,
                max: 10000000,
              },
              {
                name: 'newListingsGoal',
                label: 'New listings goal',
                type: 'number',
                min: 0,
                max: 10000,
              },
              {
                name: 'answerMessagesWithin',
                label: 'Answer messages within hours',
                type: 'number',
                min: 1,
                max: 72,
              },
            ],
          },
        },
      ],
    },
  ],
);
