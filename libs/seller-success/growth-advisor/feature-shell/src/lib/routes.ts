import { toOptions } from '@marketplace/core/forms/util';
import { GOAL_VIEWS } from '@marketplace/entities/goal/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { GrowthAdvisorStore } from '@marketplace/seller-success/growth-advisor/data-access';
import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';

/** Ideas to sell more. */
export const routes = pagesOf(
  {
    domain: 'seller-success/growth-advisor',
    access: 'signed-in',
    store: GrowthAdvisorStore,
    views: LISTING_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'growth-opportunities',
      title: 'Growth opportunities',
      intro: 'Listings with something to gain.',
    },
    {
      page: 'detail',
      name: 'growth-opportunity',
      title: 'Growth opportunity',
    },
    {
      page: 'ask',
      name: 'accept-a-suggestion',
      title: 'Accept a suggestion',
      intro: 'Turn a suggestion into a change.',
      submit: 'Apply it',
      done: 'Applied. We measure the effect.',
      about: 'listing',
      steps: [
        {
          name: 'Accept',
          schema: {
            fields: [
              {
                name: 'listing',
                label: 'Listing',
                type: 'text',
                required: true,
              },
              {
                name: 'suggestion',
                label: 'Suggestion',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Lower price',
                  'Better pictures',
                  'Longer offer',
                  'Free delivery',
                ]),
              },
              {
                name: 'tryDays',
                label: 'Try for days',
                type: 'number',
                min: 7,
                max: 90,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'growth-potential',
      title: 'Growth potential',
      intro: 'How much more you could sell.',
      views: GOAL_VIEWS,
      all: 'goals',
      notes: [
        {
          heading: 'One at a time',
          text: 'Change one thing, then see what it did.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'dismiss-suggestions',
      title: 'Dismiss suggestions',
      intro: 'Hide advice that does not fit your shop.',
      submit: 'Dismiss',
      done: 'We will not suggest these again.',
      about: 'listing',
      steps: [
        {
          name: 'Dismiss',
          schema: {
            fields: [
              {
                name: 'kindSuggestion',
                label: 'Kind of suggestion',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Price',
                  'Pictures',
                  'Delivery',
                  'Advertising',
                ]),
              },
              { name: 'why', label: 'Why?', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
