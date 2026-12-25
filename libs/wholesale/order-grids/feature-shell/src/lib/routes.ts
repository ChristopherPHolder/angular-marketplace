import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { OrderGridsStore } from '@marketplace/wholesale/order-grids/data-access';
import { ITEM_VIEWS } from '@marketplace/entities/item/ui';

/** Sizes and colours ordered side by side. */
export const routes = pagesOf(
  {
    domain: 'wholesale/order-grids',
    access: 'permission',
    store: OrderGridsStore,
    views: ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'order-grids',
      title: 'Order grids',
      intro: 'The articles that dealers order as a matrix of variants.',
    },
    {
      page: 'detail',
      name: 'order-grid',
      title: 'Order grid',
    },
    {
      page: 'ask',
      name: 'build-an-order-grid',
      title: 'Build an order grid',
      intro: 'Say which variants go across and which go down.',
      submit: 'Build the grid',
      done: 'The grid is ready for dealers to fill in.',
      about: 'order',
      steps: [
        {
          name: 'Article',
          schema: {
            fields: [
              {
                name: 'articleNumber',
                label: 'Article number',
                type: 'text',
                required: true,
              },
              {
                name: 'across',
                label: 'Across',
                type: 'choice',
                required: true,
                options: toOptions(['Sizes', 'Colours', 'Lengths']),
              },
              {
                name: 'down',
                label: 'Down',
                type: 'choice',
                required: true,
                options: toOptions(['Colours', 'Widths', 'Materials']),
              },
            ],
          },
        },
        {
          name: 'Rules',
          schema: {
            fields: [
              {
                name: 'smallestQuantityPer',
                label: 'Smallest quantity per cell',
                type: 'number',
                min: 0,
                max: 1000,
              },
              {
                name: 'orderFullCartons',
                label: 'Order in full cartons only',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'grid-ordering',
      title: 'Grid ordering',
      intro: 'Which variants move and which are left on the shelf.',
    },
    {
      page: 'ask',
      name: 'paste-an-order',
      title: 'Paste an order',
      intro: 'Copy rows from your spreadsheet instead of typing them.',
      submit: 'Check the lines',
      done: 'We read your lines. Look over the result before you confirm.',
      about: 'order',
      steps: [
        {
          name: 'Your lines',
          schema: {
            fields: [
              {
                name: 'articleVariantQuantity',
                label: 'Article, variant and quantity on each row',
                type: 'long-text',
                required: true,
              },
              { name: 'reference', label: 'Your reference', type: 'text' },
            ],
          },
        },
      ],
    },
  ],
);
