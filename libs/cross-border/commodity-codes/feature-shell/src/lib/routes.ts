import { CATEGORY_VIEWS } from '@marketplace/entities/category/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CommodityCodesStore } from '@marketplace/cross-border/commodity-codes/data-access';
import { ITEM_VIEWS } from '@marketplace/entities/item/ui';

/** The customs code of every product. */
export const routes = pagesOf(
  {
    domain: 'cross-border/commodity-codes',
    access: 'permission',
    store: CommodityCodesStore,
    views: ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'classified-products',
      title: 'Classified products',
      intro: 'Goods with a confirmed code.',
      always: { status: 'approved' },
    },
    {
      page: 'detail',
      name: 'classification-record',
      title: 'Classification record',
    },
    {
      page: 'ask',
      name: 'classify-a-product',
      title: 'Classify a product',
      intro: 'Pick the code the border will accept.',
      submit: 'Save the code',
      done: 'The code waits for a second look.',
      steps: [
        {
          name: 'Product',
          schema: {
            fields: [
              {
                name: 'itemNumber',
                label: 'Item number',
                type: 'text',
                required: true,
              },
              {
                name: 'commodityCode',
                label: 'Commodity code',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Reasoning',
          schema: {
            fields: [
              { name: 'material', label: 'Material', type: 'text' },
              { name: 'intendedUse', label: 'Intended use', type: 'long-text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'classification-coverage',
      title: 'Classification coverage',
      intro: 'Products still without a code, by category.',
      views: CATEGORY_VIEWS,
      all: 'categories',
    },
    {
      page: 'ask',
      name: 'review-a-suggestion',
      title: 'Review a suggestion',
      intro: 'The machine proposes, a person decides.',
      submit: 'Record the answer',
      done: 'The suggestion is dealt with.',
      steps: [
        {
          name: 'Suggestion',
          schema: {
            fields: [
              {
                name: 'itemNumber',
                label: 'Item number',
                type: 'text',
                required: true,
              },
              {
                name: 'verdict',
                label: 'Verdict',
                type: 'choice',
                required: true,
                options: toOptions(['Accept', 'Change', 'Reject']),
              },
              { name: 'betterCode', label: 'Better code', type: 'text' },
              { name: 'why', label: 'Why', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
