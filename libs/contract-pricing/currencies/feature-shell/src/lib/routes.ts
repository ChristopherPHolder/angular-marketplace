import { MARKET_VIEWS } from '@marketplace/entities/market/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CurrenciesStore } from '@marketplace/contract-pricing/currencies/data-access';
import { PRICE_LIST_VIEWS } from '@marketplace/entities/price-list/ui';

/** Prices kept in more than one currency. */
export const routes = pagesOf(
  {
    domain: 'contract-pricing/currencies',
    access: 'permission',
    store: CurrenciesStore,
    views: PRICE_LIST_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'currency-price-books',
      title: 'Currency price books',
      intro: 'Price books for each currency and market.',
      views: MARKET_VIEWS,
      all: 'markets',
    },
    {
      page: 'detail',
      name: 'currency-price-book',
      title: 'Currency price book',
    },
    {
      page: 'ask',
      name: 'add-a-currency-price-book',
      title: 'Add a currency price book',
      intro: 'Sell in a new currency with its own book.',
      submit: 'Add it',
      done: 'Added. Prices are converted overnight.',
      steps: [
        {
          name: 'Book',
          schema: {
            fields: [
              {
                name: 'currency',
                label: 'Currency',
                type: 'choice',
                required: true,
                options: toOptions(['EUR', 'USD', 'GBP', 'CHF', 'SEK']),
              },
              {
                name: 'basePriceList',
                label: 'Base price list',
                type: 'text',
                required: true,
              },
              {
                name: 'refresh',
                label: 'Refresh',
                type: 'choice',
                options: toOptions(['Daily', 'Weekly', 'Never']),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'exchange-exposure',
      title: 'Exchange exposure',
      intro: 'How rate movements change your margin.',
      notes: [
        {
          heading: 'Fixed prices',
          text: 'Stable prices please buyers but shift the risk to you.',
        },
      ],
    },
    {
      page: 'settings',
      name: 'set-rounding-rules',
      title: 'Set rounding rules',
      intro: 'Decide how converted prices are rounded.',
      submit: 'Save rounding',
      done: 'Saved. The next refresh uses it.',
      steps: [
        {
          name: 'Rounding',
          schema: {
            fields: [
              {
                name: 'round',
                label: 'Round to',
                type: 'choice',
                options: toOptions([
                  'Whole amounts',
                  'Fifty cents',
                  'Ninety-nine cents',
                ]),
              },
              {
                name: 'alwaysRoundUp',
                label: 'Always round up',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
