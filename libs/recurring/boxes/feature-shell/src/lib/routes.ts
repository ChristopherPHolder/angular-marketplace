import { ITEM_VIEWS } from '@marketplace/entities/item/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { BoxesStore } from '@marketplace/recurring/boxes/data-access';
import { SUBSCRIPTION_VIEWS } from '@marketplace/entities/subscription/ui';

/** Curated boxes sent regularly. */
export const routes = pagesOf(
  {
    domain: 'recurring/boxes',
    access: 'permission',
    store: BoxesStore,
    views: SUBSCRIPTION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'subscription-boxes',
      title: 'Subscription boxes',
      intro: 'Box subscriptions and their state.',
    },
    {
      page: 'detail',
      name: 'box-edition',
      title: 'Box edition',
      views: ITEM_VIEWS,
      one: 'item',
      all: 'items',
    },
    {
      page: 'ask',
      name: 'plan-a-box-edition',
      title: 'Plan a box edition',
      intro: 'Choose the theme and contents of the next box.',
      submit: 'Plan it',
      done: 'The edition is planned. Stock is reserved.',
      steps: [
        {
          name: 'Edition',
          schema: {
            fields: [
              { name: 'theme', label: 'Theme', type: 'text', required: true },
              {
                name: 'ships',
                label: 'Ships on',
                type: 'date',
                required: true,
              },
              {
                name: 'productNumbersOne',
                label: 'Product numbers, one per line',
                type: 'long-text',
                required: true,
              },
              {
                name: 'numberBoxes',
                label: 'Number of boxes',
                type: 'number',
                required: true,
                min: 1,
                max: 100000,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'box-satisfaction',
      title: 'Box satisfaction',
      intro: 'How people rated past editions.',
      notes: [
        {
          heading: 'Variety',
          text: 'Repeating a favourite is fine. Repeating it twice is not.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'choose-box-contents',
      title: 'Choose box contents',
      intro: 'Swap an item before the deadline.',
      submit: 'Save my choice',
      done: 'Saved for the next box.',
      steps: [
        {
          name: 'Choice',
          schema: {
            fields: [
              {
                name: 'subscriptionReference',
                label: 'Subscription reference',
                type: 'text',
                required: true,
              },
              {
                name: 'itemLeaveOut',
                label: 'Item to leave out',
                type: 'text',
                required: true,
              },
              { name: 'itemInstead', label: 'Item instead', type: 'text' },
              {
                name: 'dietaryOtherWishes',
                label: 'Dietary or other wishes',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
