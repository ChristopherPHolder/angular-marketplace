import { pagesOf } from '@marketplace/core/kinds/feature';
import { PlanningStore } from '@marketplace/live/planning/data-access';
import { LIVE_SHOW_VIEWS } from '@marketplace/entities/live-show/ui';

/** Preparing a show. */
export const routes = pagesOf(
  {
    domain: 'live/planning',
    access: 'permission',
    store: PlanningStore,
    views: LIVE_SHOW_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'my-shows',
      title: 'My shows',
      intro: 'Your shows, past and to come.',
    },
    {
      page: 'create',
      name: 'plan-a-show',
      title: 'Plan a show',
      intro: 'The title, the time and what you will sell.',
      submit: 'Plan it',
      done: 'It is planned. Write the script next.',
    },
    {
      page: 'ask',
      name: 'show-script',
      title: 'Show script',
      intro: 'What you say and show, minute by minute.',
      submit: 'Save the script',
      done: 'The script is saved. It shows on your screen while you are live.',
      about: 'listing',
      steps: [
        {
          name: 'Opening',
          schema: {
            fields: [
              {
                name: 'greetThem',
                label: 'How you greet them',
                type: 'long-text',
                required: true,
              },
              {
                name: 'minutes',
                label: 'Minutes for it',
                type: 'number',
                min: 1,
                max: 15,
              },
            ],
          },
        },
        {
          name: 'Offers',
          schema: {
            fields: [
              {
                name: 'listingsOrderOne',
                label: 'Listings in order, one for each line',
                type: 'long-text',
                required: true,
              },
              {
                name: 'questionAskAudience',
                label: 'A question to ask the audience',
                type: 'text',
              },
            ],
          },
        },
        {
          name: 'Ending',
          schema: {
            fields: [
              {
                name: 'sayEnd',
                label: 'What you say at the end',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
