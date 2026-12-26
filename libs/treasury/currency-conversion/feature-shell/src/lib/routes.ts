import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CurrencyConversionStore } from '@marketplace/treasury/currency-conversion/data-access';
import { BANK_TRANSACTION_VIEWS } from '@marketplace/entities/bank-transaction/ui';

/** Changing one currency into another. */
export const routes = pagesOf(
  {
    domain: 'treasury/currency-conversion',
    access: 'permission',
    store: CurrencyConversionStore,
    views: BANK_TRANSACTION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'conversions',
      title: 'Conversions',
      intro: 'Currency movements.',
    },
    {
      page: 'detail',
      name: 'conversion-record',
      title: 'Conversion record',
    },
    {
      page: 'ask',
      name: 'convert-currency',
      title: 'Convert currency',
      intro: 'Change money at the rate of the day.',
      submit: 'Request the conversion',
      done: 'The conversion is ordered.',
      steps: [
        {
          name: 'Conversion',
          schema: {
            fields: [
              {
                name: 'sellAmount',
                label: 'Sell amount',
                type: 'number',
                required: true,
                min: 1,
                max: 100000000,
              },
              {
                name: 'fromCurrency',
                label: 'From currency',
                type: 'choice',
                required: true,
                options: toOptions(['Euro', 'Dollar', 'Pound', 'Franc']),
              },
              {
                name: 'into',
                label: 'Into',
                type: 'choice',
                required: true,
                options: toOptions(['Euro', 'Dollar', 'Pound', 'Franc']),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'conversion-cost',
      title: 'Conversion cost',
      intro: 'What changing money costs us.',
      notes: [
        {
          heading: 'Spread',
          text: 'The fee is often hidden in the rate. Compare with the middle rate.',
        },
      ],
    },
    {
      page: 'settings',
      name: 'set-auto-conversion',
      title: 'Set auto conversion',
      intro: 'Convert foreign income by itself.',
      submit: 'Save the rule',
      done: 'The rule is saved.',
      steps: [
        {
          name: 'Rule',
          schema: {
            fields: [
              {
                name: 'convertAboveThis',
                label: 'Convert above this balance',
                type: 'number',
                min: 0,
                max: 10000000,
              },
              {
                name: 'runEvery',
                label: 'Run every',
                type: 'choice',
                options: toOptions(['Day', 'Week', 'Month']),
              },
              {
                name: 'keepForeignAccounts',
                label: 'Keep foreign accounts for payments',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
