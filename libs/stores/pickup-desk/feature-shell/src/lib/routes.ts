import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PickupDeskStore } from '@marketplace/stores/pickup-desk/data-access';
import { ORDER_VIEWS } from '@marketplace/entities/order/ui';

/** Orders waiting to be fetched. */
export const routes = pagesOf(
  {
    domain: 'stores/pickup-desk',
    access: 'permission',
    store: PickupDeskStore,
    views: ORDER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'orders-to-pick-up',
      title: 'Orders to pick up',
      intro: 'Packed and waiting at the desk.',
      always: { status: 'ready' },
    },
    {
      page: 'ask',
      name: 'hand-over-an-order',
      title: 'Hand over an order',
      intro: 'Ask for the order number or the code from the message.',
      submit: 'Hand it over',
      done: 'Handed over. Enjoy the rest of your day.',
      about: 'order',
      steps: [
        {
          name: 'Check',
          schema: {
            fields: [
              {
                name: 'orderNumberCode',
                label: 'Order number or code',
                type: 'text',
                required: true,
              },
              {
                name: 'theyProved',
                label: 'How they proved it',
                type: 'choice',
                required: true,
                options: toOptions(['Code', 'ID card', 'E-mail']),
              },
            ],
          },
        },
        {
          name: 'Result',
          schema: {
            fields: [
              {
                name: 'everythingThere',
                label: 'Everything is there',
                type: 'yes-no',
              },
              { name: 'note', label: 'A note', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
