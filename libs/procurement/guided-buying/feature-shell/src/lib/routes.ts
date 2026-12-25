import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { GuidedBuyingStore } from '@marketplace/procurement/guided-buying/data-access';
import { CATALOG_VIEWS } from '@marketplace/entities/catalog/ui';

/** Steering people to the right place to buy. */
export const routes = pagesOf(
  {
    domain: 'procurement/guided-buying',
    access: 'signed-in',
    store: GuidedBuyingStore,
    views: CATALOG_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'buying-guides',
      title: 'Buying guides',
      intro: 'Where to buy the usual things, and what to avoid.',
    },
    {
      page: 'detail',
      name: 'buying-guide',
      title: 'Buying guide',
      related: { views: LISTING_VIEWS, all: 'listings' },
    },
    {
      page: 'ask',
      name: 'ask-for-something-new',
      title: 'Ask for something new',
      intro: 'Nothing in the catalogs fits? Describe what you are after.',
      submit: 'Ask for it',
      done: 'Procurement will tell you where to get it.',
      about: 'listing',
      steps: [
        {
          name: 'What',
          schema: {
            fields: [
              {
                name: 'need',
                label: 'What do you need?',
                type: 'text',
                required: true,
              },
              {
                name: 'whyUsualChoice',
                label: 'Why the usual choice does not work',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'When and how much',
          schema: {
            fields: [
              { name: 'neededBy', label: 'Needed by', type: 'date' },
              {
                name: 'budget',
                label: 'Budget',
                type: 'number',
                min: 1,
                max: 1000000,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'where-to-buy-it',
      title: 'Where to buy it',
      intro: 'Catalogs and listings we prefer, side by side.',
      notes: [
        {
          heading: 'Why it matters',
          text: 'Buying from a preferred source keeps agreed prices and terms.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'suggest-a-guide',
      title: 'Suggest a guide',
      intro: 'Which topic keeps coming up without a clear answer?',
      submit: 'Suggest it',
      done: 'Thank you. A buyer will look at your idea.',
      about: 'listing',
      steps: [
        {
          name: 'Idea',
          schema: {
            fields: [
              { name: 'topic', label: 'Topic', type: 'text', required: true },
              {
                name: 'whoWouldRead',
                label: 'Who would read it?',
                type: 'choice',
                options: toOptions([
                  'Everyone',
                  'One department',
                  'Buyers only',
                ]),
              },
              {
                name: 'shouldSay',
                label: 'What should it say?',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
