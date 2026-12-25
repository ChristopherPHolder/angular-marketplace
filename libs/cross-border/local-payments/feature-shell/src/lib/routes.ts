import { MARKET_VIEWS } from '@marketplace/entities/market/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { LocalPaymentsStore } from '@marketplace/cross-border/local-payments/data-access';
import { PAYMENT_VIEWS } from '@marketplace/entities/payment/ui';

/** How buyers in each country like to pay. */
export const routes = pagesOf(
  {
    domain: 'cross-border/local-payments',
    access: 'permission',
    store: LocalPaymentsStore,
    views: PAYMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'payment-methods-by-country',
      title: 'Payment methods by country',
      intro: 'What each country can use.',
      views: MARKET_VIEWS,
      all: 'markets',
    },
    {
      page: 'detail',
      name: 'local-payment-method',
      title: 'Local payment method',
    },
    {
      page: 'ask',
      name: 'enable-a-payment-method',
      title: 'Enable a payment method',
      intro: 'Offer what people there trust.',
      submit: 'Enable it',
      done: 'The method shows after a test payment.',
      steps: [
        {
          name: 'Method',
          schema: {
            fields: [
              {
                name: 'country',
                label: 'Country',
                type: 'text',
                required: true,
              },
              {
                name: 'method',
                label: 'Method',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Bank transfer',
                  'Wallet',
                  'Card scheme',
                  'Pay later',
                  'Cash on delivery',
                ]),
              },
            ],
          },
        },
        {
          name: 'Terms',
          schema: {
            fields: [
              {
                name: 'feePercent',
                label: 'Fee in percent',
                type: 'number',
                min: 0,
                max: 20,
              },
              { name: 'testFirst', label: 'Test first', type: 'yes-no' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'method-acceptance',
      title: 'Method acceptance',
      intro: 'Which methods go through, and which fail.',
    },
    {
      page: 'settings',
      name: 'set-method-order',
      title: 'Set method order',
      intro: 'The familiar one first.',
      submit: 'Save the order',
      done: 'Checkout shows them in this order.',
      steps: [
        {
          name: 'Order',
          schema: {
            fields: [
              {
                name: 'country',
                label: 'Country',
                type: 'text',
                required: true,
              },
              {
                name: 'firstMethod',
                label: 'First method',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Card',
                  'Wallet',
                  'Bank transfer',
                  'Pay later',
                ]),
              },
              {
                name: 'secondMethod',
                label: 'Second method',
                type: 'choice',
                options: toOptions([
                  'Card',
                  'Wallet',
                  'Bank transfer',
                  'Pay later',
                ]),
              },
            ],
          },
        },
        {
          name: 'Care',
          schema: {
            fields: [
              {
                name: 'hideMethodsThat',
                label: 'Hide methods that fail often',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
