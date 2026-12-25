import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/procurement/home/data-access';
import { REQUISITION_VIEWS } from '@marketplace/entities/requisition/ui';

/** Buying for a company, from the wish to the order. */
export const routes = pagesOf(
  {
    domain: 'procurement/home',
    access: 'signed-in',
    store: HomeStore,
    views: REQUISITION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'my-buying',
      title: 'My buying',
      intro: 'Your requests and orders, and what each one is waiting for.',
    },
    {
      page: 'detail',
      name: 'buying-task',
      title: 'Buying task',
    },
    {
      page: 'create',
      name: 'start-a-purchase',
      title: 'Start a purchase',
      intro:
        'Say what you need. The rules of your company decide who looks at it.',
      submit: 'Send for approval',
      done: 'Your request is with the approver.',
      about: 'listing',
    },
    {
      page: 'overview',
      name: 'buying-today',
      title: 'Buying today',
      intro: 'Requests and orders that moved since this morning.',
      notes: [
        {
          heading: 'Before you order',
          text: 'Check the preferred list first. It is usually cheaper and needs no second approval.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'hand-over-my-tasks',
      title: 'Hand over my tasks',
      intro: 'Going away? Somebody else takes over until you are back.',
      submit: 'Hand them over',
      done: 'Your open tasks have moved.',
      about: 'order',
      steps: [
        {
          name: 'Handover',
          schema: {
            fields: [
              {
                name: 'whoTakesOver',
                label: 'Who takes over?',
                type: 'text',
                required: true,
              },
              { name: 'from', label: 'From', type: 'date', required: true },
              { name: 'until', label: 'Until', type: 'date', required: true },
              {
                name: 'anythingTheyShould',
                label: 'Anything they should know',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
