import { toOptions } from '@marketplace/core/forms/util';
import { ORDER_VIEWS } from '@marketplace/entities/order/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { LimitsStore } from '@marketplace/rules-engine/limits/data-access';
import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';

/** How much one shopper may buy. */
export const routes = pagesOf(
  {
    domain: 'rules-engine/limits',
    access: 'permission',
    store: LimitsStore,
    views: BUSINESS_RULE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'purchase-limits',
      title: 'Purchase limits',
      intro: 'Caps on quantity and value, and what they protect.',
    },
    {
      page: 'detail',
      name: 'purchase-limit',
      title: 'Purchase limit',
    },
    {
      page: 'ask',
      name: 'set-a-purchase-limit',
      title: 'Set a purchase limit',
      intro: 'Keep scarce goods from going to one buyer.',
      submit: 'Set the limit',
      done: 'The limit applies from now.',
      about: 'order',
      steps: [
        {
          name: 'What',
          schema: {
            fields: [
              {
                name: 'itemCategory',
                label: 'Item or category',
                type: 'text',
                required: true,
              },
              {
                name: 'mostPerShopper',
                label: 'Most per shopper',
                type: 'number',
                required: true,
                min: 1,
                max: 1000,
              },
            ],
          },
        },
        {
          name: 'Window',
          schema: {
            fields: [
              {
                name: 'countedOver',
                label: 'Counted over',
                type: 'choice',
                required: true,
                options: toOptions([
                  'One order',
                  'One day',
                  'One week',
                  'The whole campaign',
                ]),
              },
              {
                name: 'messageShownShopper',
                label: 'Message shown to the shopper',
                type: 'text',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'limit-effect',
      title: 'Limit effect',
      intro: 'How many orders were stopped or trimmed.',
      views: ORDER_VIEWS,
      all: 'orders',
    },
    {
      page: 'ask',
      name: 'unblock-a-shopper',
      title: 'Unblock a shopper',
      intro: 'Let through somebody a limit caught by mistake.',
      submit: 'Lift the block',
      done: 'The shopper can order again.',
      about: 'order',
      steps: [
        {
          name: 'Shopper',
          schema: {
            fields: [
              {
                name: 'eMailShopper',
                label: 'E-mail of the shopper',
                type: 'text',
                required: true,
              },
              { name: 'orderNumber', label: 'Order number', type: 'text' },
            ],
          },
        },
        {
          name: 'Decision',
          schema: {
            fields: [
              {
                name: 'reason',
                label: 'Reason',
                type: 'long-text',
                required: true,
              },
              { name: 'onlyThisOnce', label: 'Only this once', type: 'yes-no' },
            ],
          },
        },
      ],
    },
  ],
);
