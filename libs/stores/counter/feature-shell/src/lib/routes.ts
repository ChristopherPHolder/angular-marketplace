import { toOptions } from '@marketplace/core/forms/util';
import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CounterStore } from '@marketplace/stores/counter/data-access';
import { ORDER_VIEWS } from '@marketplace/entities/order/ui';

/** Selling face to face. */
export const routes = pagesOf(
  {
    domain: 'stores/counter',
    access: 'permission',
    store: CounterStore,
    views: ORDER_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'counter',
      title: 'Counter',
      intro: 'What is being sold at this till, and what was sold last.',
      notes: [
        {
          heading: 'No connection?',
          text: 'Keep selling. Cash is noted and sent once you are back online.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'take-a-payment',
      title: 'Take a payment',
      intro: 'Say the total out loud before you take it.',
      submit: 'Take the money',
      done: 'Paid. The receipt is ready.',
      about: 'order',
      steps: [
        {
          name: 'Payment',
          schema: {
            fields: [
              {
                name: 'amount',
                label: 'Amount',
                type: 'number',
                required: true,
                min: 0,
                max: 100000,
              },
              {
                name: 'paid',
                label: 'Paid with',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Cash',
                  'Card',
                  'Gift card',
                  'Bank transfer',
                ]),
              },
            ],
          },
        },
        {
          name: 'Receipt',
          schema: {
            fields: [
              { name: 'sendByE', label: 'Send by e-mail', type: 'yes-no' },
              {
                name: 'eMailReceipt',
                label: 'E-mail for the receipt',
                type: 'email',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'detail',
      name: 'receipt',
      title: 'Receipt',
      related: { views: LISTING_VIEWS, all: 'listings' },
    },
  ],
);
