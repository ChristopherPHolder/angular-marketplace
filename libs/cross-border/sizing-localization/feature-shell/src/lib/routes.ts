import { CATEGORY_VIEWS } from '@marketplace/entities/category/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SizingLocalizationStore } from '@marketplace/cross-border/sizing-localization/data-access';
import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';

/** Sizes that mean the same in every country. */
export const routes = pagesOf(
  {
    domain: 'cross-border/sizing-localization',
    access: 'permission',
    store: SizingLocalizationStore,
    views: BUSINESS_RULE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'size-conversions',
      title: 'Size conversions',
      intro: 'Charts from one country’s sizes to another’s.',
      views: CATEGORY_VIEWS,
      all: 'categories',
    },
    {
      page: 'detail',
      name: 'size-conversion-table',
      title: 'Size conversion table',
    },
    {
      page: 'ask',
      name: 'add-a-conversion',
      title: 'Add a conversion',
      intro: 'So a medium there is a medium here.',
      submit: 'Save it',
      done: 'The chart shows on matching listings.',
      steps: [
        {
          name: 'Conversion',
          schema: {
            fields: [
              {
                name: 'category',
                label: 'Category',
                type: 'text',
                required: true,
              },
              {
                name: 'fromSystem',
                label: 'From system',
                type: 'choice',
                required: true,
                options: toOptions(['EU', 'UK', 'US', 'Japan']),
              },
              {
                name: 'system',
                label: 'To system',
                type: 'choice',
                required: true,
                options: toOptions(['EU', 'UK', 'US', 'Japan']),
              },
            ],
          },
        },
        {
          name: 'Rows',
          schema: {
            fields: [
              {
                name: 'sizePairsOne',
                label: 'Size pairs, one per line',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'fit-complaints-by-country',
      title: 'Fit complaints by country',
      intro: 'Where sizes disappoint most.',
      views: CATEGORY_VIEWS,
      all: 'categories',
    },
    {
      page: 'ask',
      name: 'test-a-conversion',
      title: 'Test a conversion',
      intro: 'Try one size before buyers do.',
      submit: 'Test it',
      done: 'This is what a buyer would see.',
      steps: [
        {
          name: 'Test',
          schema: {
            fields: [
              {
                name: 'category',
                label: 'Category',
                type: 'text',
                required: true,
              },
              {
                name: 'sizeEntered',
                label: 'Size entered',
                type: 'text',
                required: true,
              },
              {
                name: 'shoppersCountry',
                label: 'Shopper’s country',
                type: 'text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
