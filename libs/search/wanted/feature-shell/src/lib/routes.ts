import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { WantedStore } from '@marketplace/search/wanted/data-access';
import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';

/** What people are looking for themselves. */
export const routes = pagesOf(
  {
    domain: 'search/wanted',
    store: WantedStore,
    views: LISTING_VIEWS,
    isOnShow: true,
  },
  [
    {
      page: 'list',
      name: 'wanted-ads',
      title: 'Wanted ads',
      intro: 'People looking for something. Maybe you have it in the attic.',
      always: { saleMode: 'contact' },
      asCards: true,
    },
    {
      page: 'detail',
      name: 'wanted-ad',
      title: 'Wanted ad',
    },
    {
      page: 'ask',
      name: 'post-a-wanted-ad',
      title: 'Post a wanted ad',
      intro: 'Say what you want, and let sellers come to you.',
      submit: 'Post it',
      done: 'Your ad is out there. We tell you when somebody answers.',
      signedIn: true,
      about: 'listing',
      steps: [
        {
          name: 'What',
          schema: {
            fields: [
              {
                name: 'areLooking',
                label: 'What are you looking for?',
                type: 'text',
                required: true,
              },
              { name: 'describe', label: 'Describe it', type: 'long-text' },
              {
                name: 'condition',
                label: 'Condition',
                type: 'choice',
                options: toOptions(['New', 'As new', 'Used', 'Doesn’t matter']),
              },
            ],
          },
        },
        {
          name: 'Terms',
          schema: {
            fields: [
              {
                name: 'wouldPay',
                label: 'What would you pay?',
                type: 'number',
                min: 1,
                max: 1000000,
              },
              { name: 'whereAre', label: 'Where are you?', type: 'text' },
              { name: 'untilWhen', label: 'Until when?', type: 'date' },
            ],
          },
        },
      ],
    },
  ],
);
