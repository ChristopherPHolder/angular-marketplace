import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { StockOrdersStore } from '@marketplace/wholesale/stock-orders/data-access';
import { STOCK_ITEM_VIEWS } from '@marketplace/entities/stock-item/ui';

/** Refills that keep dealers from running out. */
export const routes = pagesOf(
  {
    domain: 'wholesale/stock-orders',
    access: 'permission',
    store: StockOrdersStore,
    views: STOCK_ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'replenishment-orders',
      title: 'Replenishment orders',
      intro: 'Stock lines that are due for a refill.',
    },
    {
      page: 'detail',
      name: 'replenishment-order',
      title: 'Replenishment order',
    },
    {
      page: 'settings',
      name: 'set-auto-replenishment',
      title: 'Set auto replenishment',
      intro: 'Decide once, and the shelves fill themselves.',
      submit: 'Save the rule',
      done: 'The rule is saved. We order when stock drops below your mark.',
      steps: [
        {
          name: 'When',
          schema: {
            fields: [
              {
                name: 'reorderBelowMany',
                label: 'Reorder below how many units',
                type: 'number',
                min: 0,
                max: 10000,
              },
              {
                name: 'fillUp',
                label: 'Fill up to',
                type: 'number',
                min: 1,
                max: 20000,
              },
            ],
          },
        },
        {
          name: 'How',
          schema: {
            fields: [
              {
                name: 'order',
                label: 'Order on',
                type: 'choice',
                options: toOptions(['Monday', 'Wednesday', 'Friday']),
              },
              {
                name: 'askMeBefore',
                label: 'Ask me before sending',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'dealer-stock-levels',
      title: 'Dealer stock levels',
      intro: 'How full dealers’ shelves are, as far as they tell us.',
    },
    {
      page: 'ask',
      name: 'upload-dealer-stock',
      title: 'Upload dealer stock',
      intro: 'Send your stock file, and we work out what you need.',
      submit: 'Upload the counts',
      done: 'The counts are in. Suggestions follow within the hour.',
      about: 'order',
      steps: [
        {
          name: 'Your file',
          schema: {
            fields: [
              {
                name: 'linkStockFile',
                label: 'Link to the stock file',
                type: 'link',
                required: true,
              },
              {
                name: 'counted',
                label: 'Counted on',
                type: 'date',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Note',
          schema: {
            fields: [
              {
                name: 'anythingUnusualAbout',
                label: 'Anything unusual about these numbers',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
