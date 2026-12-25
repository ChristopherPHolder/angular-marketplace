import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ProductRecallsStore } from '@marketplace/trust-safety/product-recalls/data-access';
import { RECALL_VIEWS } from '@marketplace/entities/recall/ui';

/** Dangerous products and the people who own them. */
export const routes = pagesOf(
  {
    domain: 'trust-safety/product-recalls',
    access: 'permission',
    store: ProductRecallsStore,
    views: RECALL_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'recall-notices',
      title: 'Recall notices',
      intro: 'Recalls running now, with the risk of each.',
    },
    {
      page: 'detail',
      name: 'recall-match',
      title: 'Recall match',
      related: { views: LISTING_VIEWS, all: 'listings' },
    },
    {
      page: 'create',
      name: 'publish-a-recall-warning',
      title: 'Publish a recall warning',
      intro: 'Describe the risk plainly and what owners should do.',
      submit: 'Publish it',
      done: 'The warning is saved. Notify buyers when the matches look right.',
    },
    {
      page: 'overview',
      name: 'recall-reach',
      title: 'Recall reach',
      intro: 'How many affected buyers we reached and how many returned it.',
    },
    {
      page: 'ask',
      name: 'notify-affected-buyers',
      title: 'Notify affected buyers',
      intro: 'Reach people who already have the product at home.',
      submit: 'Send the warning',
      done: 'The warning is on its way to every buyer we found.',
      about: 'listing',
      steps: [
        {
          name: 'Recall',
          schema: {
            fields: [
              {
                name: 'recallNumber',
                label: 'Recall number',
                type: 'text',
                required: true,
              },
              {
                name: 'channels',
                label: 'Channels',
                type: 'choices',
                required: true,
                options: toOptions(['E-mail', 'Text message', 'In the inbox']),
              },
            ],
          },
        },
        {
          name: 'Message',
          schema: {
            fields: [
              {
                name: 'theyMust',
                label: 'What they must do',
                type: 'long-text',
                required: true,
              },
              {
                name: 'remindThoseWho',
                label: 'Remind those who don’t open it',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
