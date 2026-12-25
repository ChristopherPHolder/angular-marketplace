import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ReceivingStore } from '@marketplace/warehouse/receiving/data-access';
import { PURCHASE_ORDER_VIEWS } from '@marketplace/entities/purchase-order/ui';

/** Taking in what was ordered. */
export const routes = pagesOf(
  {
    domain: 'warehouse/receiving',
    access: 'permission',
    store: ReceivingStore,
    views: PURCHASE_ORDER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'expected-deliveries',
      title: 'Expected deliveries',
      intro: 'What suppliers still owe you, with the earliest on top.',
      always: { status: 'ordered' },
    },
    {
      page: 'ask',
      name: 'receive-a-delivery',
      title: 'Receive a delivery',
      intro: 'Count what arrived before you sign for it.',
      submit: 'Book it in',
      done: 'Booked in. The stock is up to date.',
      steps: [
        {
          name: 'Which delivery',
          schema: {
            fields: [
              {
                name: 'orderNumber',
                label: 'Order number',
                type: 'text',
                required: true,
              },
              {
                name: 'numberDeliveryNote',
                label: 'Number on the delivery note',
                type: 'text',
              },
            ],
          },
        },
        {
          name: 'What arrived',
          schema: {
            fields: [
              {
                name: 'parcelsCounted',
                label: 'Parcels counted',
                type: 'number',
                required: true,
                min: 1,
                max: 500,
              },
              {
                name: 'condition',
                label: 'Condition',
                type: 'choice',
                required: true,
                options: toOptions([
                  'All fine',
                  'Some damaged',
                  'Some missing',
                ]),
              },
              { name: 'remarks', label: 'Remarks', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
