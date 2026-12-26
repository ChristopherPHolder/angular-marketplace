import { TASK_VIEWS } from '@marketplace/entities/task/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { LifecycleStore } from '@marketplace/catalog-ops/lifecycle/data-access';
import { ITEM_VIEWS } from '@marketplace/entities/item/ui';

/** From launch to the last sale. */
export const routes = pagesOf(
  {
    domain: 'catalog-ops/lifecycle',
    access: 'permission',
    store: LifecycleStore,
    views: ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'product-lifecycle',
      title: 'Product lifecycle',
      intro: 'Work around products coming and going.',
      views: TASK_VIEWS,
      all: 'tasks',
    },
    {
      page: 'detail',
      name: 'product-record',
      title: 'Product record',
    },
    {
      page: 'ask',
      name: 'retire-a-product',
      title: 'Retire a product',
      intro: 'Take a product out of the range.',
      submit: 'Retire it',
      done: 'It stops selling on the chosen day.',
      steps: [
        {
          name: 'Retire',
          schema: {
            fields: [
              {
                name: 'productNumber',
                label: 'Product number',
                type: 'text',
                required: true,
              },
              {
                name: 'lastSalesDay',
                label: 'Last sales day',
                type: 'date',
                required: true,
              },
              { name: 'sellOffStock', label: 'Sell off stock', type: 'yes-no' },
              {
                name: 'successorNumber',
                label: 'Successor number',
                type: 'text',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'lifecycle-stages',
      title: 'Lifecycle stages',
      intro: 'How many products are new, running or leaving.',
      notes: [
        {
          heading: 'Tell buyers',
          text: 'Announcing early lets them stock up.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'announce-a-successor',
      title: 'Announce a successor',
      intro: 'Point people from the old model to the new one.',
      submit: 'Announce it',
      done: 'Buyers of the old product are told.',
      steps: [
        {
          name: 'Successor',
          schema: {
            fields: [
              {
                name: 'oldProductNumber',
                label: 'Old product number',
                type: 'text',
                required: true,
              },
              {
                name: 'newProductNumber',
                label: 'New product number',
                type: 'text',
                required: true,
              },
              { name: 'from', label: 'From', type: 'date', required: true },
              { name: 'message', label: 'Message', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
