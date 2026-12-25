import { ORDER_VIEWS } from '@marketplace/entities/order/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { OrderConversionStore } from '@marketplace/quoting/order-conversion/data-access';
import { QUOTE_VIEWS } from '@marketplace/entities/quote/ui';

/** Turning accepted offers into orders. */
export const routes = pagesOf(
  {
    domain: 'quoting/order-conversion',
    access: 'permission',
    store: OrderConversionStore,
    views: QUOTE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'accepted-quotes',
      title: 'Accepted quotes',
      intro: 'Accepted offers not yet turned into orders.',
    },
    {
      page: 'detail',
      name: 'conversion-check',
      title: 'Conversion check',
    },
    {
      page: 'ask',
      name: 'convert-to-an-order',
      title: 'Convert to an order',
      intro: 'Turn the accepted offer into something to deliver.',
      submit: 'Create the order',
      done: 'The order is created.',
      about: 'order',
      steps: [
        {
          name: 'Order',
          schema: {
            fields: [
              {
                name: 'quoteNumber',
                label: 'Quote number',
                type: 'text',
                required: true,
              },
              {
                name: 'customersPurchaseOrder',
                label: 'Customer’s purchase order number',
                type: 'text',
              },
              { name: 'deliverBy', label: 'Deliver by', type: 'date' },
              {
                name: 'splitIntoSeveral',
                label: 'Split into several deliveries',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'conversion-funnel',
      title: 'Conversion funnel',
      intro: 'From accepted quote to placed order.',
      views: ORDER_VIEWS,
      all: 'orders',
      notes: [
        {
          heading: 'Leaks',
          text: 'Most delays are missing addresses or tax details.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'fix-conversion-errors',
      title: 'Fix conversion errors',
      intro: 'Correct what stopped an order.',
      submit: 'Try again',
      done: 'Fixed. The conversion runs again.',
      about: 'order',
      steps: [
        {
          name: 'Fix',
          schema: {
            fields: [
              {
                name: 'quoteNumber',
                label: 'Quote number',
                type: 'text',
                required: true,
              },
              {
                name: 'problem',
                label: 'Problem',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Missing address',
                  'Price expired',
                  'Out of stock',
                  'Customer on hold',
                ]),
              },
              {
                name: 'correction',
                label: 'Correction',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
