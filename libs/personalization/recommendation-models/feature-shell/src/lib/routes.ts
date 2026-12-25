import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { RecommendationModelsStore } from '@marketplace/personalization/recommendation-models/data-access';
import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';

/** How suggestions are chosen. */
export const routes = pagesOf(
  {
    domain: 'personalization/recommendation-models',
    access: 'permission',
    store: RecommendationModelsStore,
    views: BUSINESS_RULE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'recommendation-strategies',
      title: 'Recommendation strategies',
      intro: 'The rules behind each suggestion row.',
    },
    {
      page: 'detail',
      name: 'recommendation-strategy',
      title: 'Recommendation strategy',
      related: { views: LISTING_VIEWS, all: 'listings' },
    },
    {
      page: 'settings',
      name: 'configure-a-strategy',
      title: 'Configure a strategy',
      intro: 'Mix similarity, popularity and fresh finds.',
      submit: 'Save the strategy',
      done: 'The strategy is used within an hour.',
      steps: [
        {
          name: 'Mix',
          schema: {
            fields: [
              {
                name: 'shareSimilarItems',
                label: 'Share of similar items',
                type: 'number',
                min: 0,
                max: 100,
              },
              {
                name: 'sharePopularItems',
                label: 'Share of popular items',
                type: 'number',
                min: 0,
                max: 100,
              },
              {
                name: 'shareNewItems',
                label: 'Share of new items',
                type: 'number',
                min: 0,
                max: 100,
              },
            ],
          },
        },
        {
          name: 'Guards',
          schema: {
            fields: [
              {
                name: 'onlyStock',
                label: 'Only what is in stock',
                type: 'yes-no',
              },
              {
                name: 'mostFromOne',
                label: 'Most from one seller',
                type: 'number',
                min: 1,
                max: 20,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'recommendation-revenue',
      title: 'Recommendation revenue',
      intro: 'What suggestions sell.',
    },
    {
      page: 'ask',
      name: 'exclude-items',
      title: 'Exclude items',
      intro: 'Some things shouldn’t be pushed.',
      submit: 'Exclude them',
      done: 'They won’t be suggested any more.',
      about: 'listing',
      steps: [
        {
          name: 'Items',
          schema: {
            fields: [
              {
                name: 'articleNumbersCategories',
                label: 'Article numbers or categories',
                type: 'long-text',
                required: true,
              },
              {
                name: 'reason',
                label: 'Reason',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Out of season',
                  'Sensitive',
                  'Poor quality',
                  'Legal',
                ]),
              },
            ],
          },
        },
        {
          name: 'Span',
          schema: { fields: [{ name: 'until', label: 'Until', type: 'date' }] },
        },
      ],
    },
  ],
);
