import { ITEM_VIEWS } from '@marketplace/entities/item/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ExchangesStore } from '@marketplace/returns-center/exchanges/data-access';
import { ORDER_VIEWS } from '@marketplace/entities/order/ui';

/** Swapping instead of refunding. */
export const routes = pagesOf(
  {
    domain: 'returns-center/exchanges',
    access: 'permission',
    store: ExchangesStore,
    views: ORDER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'exchanges',
      title: 'Exchanges',
      intro: 'Returns that end with another item.',
    },
    {
      page: 'detail',
      name: 'exchange',
      title: 'Exchange',
    },
    {
      page: 'ask',
      name: 'offer-an-exchange',
      title: 'Offer an exchange',
      intro: 'Keep the sale by offering the right size or colour.',
      submit: 'Offer it',
      done: 'The buyer can accept in their inbox.',
      about: 'order',
      steps: [
        {
          name: 'Exchange',
          schema: {
            fields: [
              {
                name: 'orderNumber',
                label: 'Order number',
                type: 'text',
                required: true,
              },
              {
                name: 'newItem',
                label: 'New item',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Terms',
          schema: {
            fields: [
              {
                name: 'differencePay',
                label: 'Difference to pay',
                type: 'number',
                min: -10000,
                max: 10000,
              },
              {
                name: 'offerHoldsUntil',
                label: 'Offer holds until',
                type: 'date',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'exchange-rate',
      title: 'Exchange rate',
      intro: 'How often an offer is taken instead of money.',
      views: ITEM_VIEWS,
      all: 'items',
    },
    {
      page: 'ask',
      name: 'ship-a-replacement',
      title: 'Ship a replacement',
      intro: 'Send before the old one is back, where trust allows.',
      submit: 'Send it',
      done: 'The replacement is in the picking queue.',
      about: 'order',
      steps: [
        {
          name: 'Shipment',
          schema: {
            fields: [
              {
                name: 'orderNumber',
                label: 'Order number',
                type: 'text',
                required: true,
              },
              {
                name: 'itemSend',
                label: 'Item to send',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Care',
          schema: {
            fields: [
              {
                name: 'waitReturnBe',
                label: 'Wait for the return to be scanned',
                type: 'yes-no',
              },
              {
                name: 'expressDelivery',
                label: 'Express delivery',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
