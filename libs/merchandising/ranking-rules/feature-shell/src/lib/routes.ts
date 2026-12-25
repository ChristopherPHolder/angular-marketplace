import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { RankingRulesStore } from '@marketplace/merchandising/ranking-rules/data-access';
import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';

/** What moves up or down in search and category lists. */
export const routes = pagesOf(
  {
    domain: 'merchandising/ranking-rules',
    access: 'permission',
    store: RankingRulesStore,
    views: BUSINESS_RULE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'ranking-rules',
      title: 'Ranking rules',
      intro: 'Boosts and penalties, in the order they are applied.',
    },
    {
      page: 'detail',
      name: 'ranking-rule',
      title: 'Ranking rule',
      related: { views: LISTING_VIEWS, all: 'listings' },
    },
    {
      page: 'ask',
      name: 'write-a-boost-rule',
      title: 'Write a boost rule',
      intro: 'Lift what deserves it, and say how much.',
      submit: 'Save the boost',
      done: 'The boost is drafted. Preview it before it goes live.',
      about: 'listing',
      steps: [
        {
          name: 'Boost',
          schema: {
            fields: [
              {
                name: 'nameRule',
                label: 'Name of the rule',
                type: 'text',
                required: true,
              },
              {
                name: 'shouldMoveUp',
                label: 'What should move up?',
                type: 'choice',
                required: true,
                options: toOptions([
                  'New arrivals',
                  'Fast delivery',
                  'High rating',
                  'Chosen category',
                ]),
              },
            ],
          },
        },
        {
          name: 'Strength',
          schema: {
            fields: [
              {
                name: 'liftPercent',
                label: 'Lift in percent',
                type: 'number',
                required: true,
                min: 1,
                max: 300,
              },
              { name: 'starts', label: 'Starts', type: 'date' },
              { name: 'ends', label: 'Ends', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'ranking-effect',
      title: 'Ranking effect',
      intro: 'How much each rule moved clicks and sales.',
    },
    {
      page: 'ask',
      name: 'preview-a-ranking',
      title: 'Preview a ranking',
      intro: 'Try a search as a shopper, with your rules applied.',
      submit: 'Show the order',
      done: 'This is how the list would look.',
      about: 'listing',
      steps: [
        {
          name: 'Search',
          schema: {
            fields: [
              {
                name: 'shopperTypes',
                label: 'What a shopper types',
                type: 'text',
                required: true,
              },
              { name: 'market', label: 'Market', type: 'text' },
              {
                name: 'includeDraftRules',
                label: 'Include draft rules',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
