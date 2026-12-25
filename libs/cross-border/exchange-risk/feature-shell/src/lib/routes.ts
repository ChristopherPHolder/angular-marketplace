import { toOptions } from '@marketplace/core/forms/util';
import { METRIC_VIEWS } from '@marketplace/entities/metric/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ExchangeRiskStore } from '@marketplace/cross-border/exchange-risk/data-access';
import { BANK_TRANSACTION_VIEWS } from '@marketplace/entities/bank-transaction/ui';

/** Money in other currencies, and what it might lose. */
export const routes = pagesOf(
  {
    domain: 'cross-border/exchange-risk',
    access: 'permission',
    store: ExchangeRiskStore,
    views: BANK_TRANSACTION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'currency-positions',
      title: 'Currency positions',
      intro: 'Money moved in foreign currencies.',
    },
    {
      page: 'detail',
      name: 'currency-position',
      title: 'Currency position',
    },
    {
      page: 'ask',
      name: 'record-a-hedge',
      title: 'Record a hedge',
      intro: 'Fix a rate today for money due later.',
      submit: 'Record it',
      done: 'The hedge is on the books.',
      steps: [
        {
          name: 'Hedge',
          schema: {
            fields: [
              {
                name: 'currency',
                label: 'Currency',
                type: 'choice',
                required: true,
                options: toOptions([
                  'US dollar',
                  'Pound',
                  'Swiss franc',
                  'Zloty',
                  'Krona',
                ]),
              },
              {
                name: 'amount',
                label: 'Amount',
                type: 'number',
                required: true,
                min: 1,
                max: 100000000,
              },
            ],
          },
        },
        {
          name: 'Terms',
          schema: {
            fields: [
              {
                name: 'agreedRate',
                label: 'Agreed rate',
                type: 'number',
                required: true,
                min: 0,
                max: 10000,
              },
              { name: 'due', label: 'Due', type: 'date', required: true },
              { name: 'bank', label: 'Bank', type: 'text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'exposure-overview',
      title: 'Exposure overview',
      intro: 'What is at risk in each currency.',
      views: METRIC_VIEWS,
      all: 'metrics',
    },
    {
      page: 'settings',
      name: 'set-a-settlement-currency',
      title: 'Set a settlement currency',
      intro: 'Choose what sellers are paid in.',
      submit: 'Save',
      done: 'Payouts use this currency from now.',
      steps: [
        {
          name: 'Currency',
          schema: {
            fields: [
              {
                name: 'country',
                label: 'Country',
                type: 'text',
                required: true,
              },
              {
                name: 'settle',
                label: 'Settle in',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Euro',
                  'US dollar',
                  'Pound',
                  'Local currency',
                ]),
              },
            ],
          },
        },
        {
          name: 'Timing',
          schema: {
            fields: [
              {
                name: 'convert',
                label: 'Convert',
                type: 'choice',
                required: true,
                options: toOptions(['At once', 'Daily', 'Weekly']),
              },
            ],
          },
        },
      ],
    },
  ],
);
