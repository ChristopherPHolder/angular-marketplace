import { MARKET_VIEWS } from '@marketplace/entities/market/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ImportTaxesStore } from '@marketplace/cross-border/import-taxes/data-access';
import { LEDGER_ENTRY_VIEWS } from '@marketplace/entities/ledger-entry/ui';

/** Tax owed where the goods arrive. */
export const routes = pagesOf(
  {
    domain: 'cross-border/import-taxes',
    access: 'permission',
    store: ImportTaxesStore,
    views: LEDGER_ENTRY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'import-tax-returns',
      title: 'Import tax returns',
      intro: 'What was booked for each country.',
    },
    {
      page: 'detail',
      name: 'import-tax-return',
      title: 'Import tax return',
      views: MARKET_VIEWS,
      one: 'tradingMarket',
      all: 'markets',
    },
    {
      page: 'ask',
      name: 'file-an-import-tax-return',
      title: 'File an import tax return',
      intro: 'One period, one country, one return.',
      submit: 'File it',
      done: 'The return is with the tax office.',
      steps: [
        {
          name: 'Return',
          schema: {
            fields: [
              {
                name: 'country',
                label: 'Country',
                type: 'text',
                required: true,
              },
              {
                name: 'periodFrom',
                label: 'Period from',
                type: 'date',
                required: true,
              },
              {
                name: 'periodUntil',
                label: 'Period until',
                type: 'date',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Figures',
          schema: {
            fields: [
              {
                name: 'salesPeriod',
                label: 'Sales in the period',
                type: 'number',
                required: true,
                min: 0,
                max: 100000000,
              },
              {
                name: 'taxDue',
                label: 'Tax due',
                type: 'number',
                required: true,
                min: 0,
                max: 100000000,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'tax-by-country',
      title: 'Tax by country',
      intro: 'Tax collected and tax paid, per country.',
      views: MARKET_VIEWS,
      all: 'markets',
    },
    {
      page: 'ask',
      name: 'register-for-a-tax',
      title: 'Register for a tax',
      intro: 'Register before the threshold, not after.',
      submit: 'Send the registration',
      done: 'We follow it until the number arrives.',
      steps: [
        {
          name: 'Register',
          schema: {
            fields: [
              {
                name: 'country',
                label: 'Country',
                type: 'text',
                required: true,
              },
              {
                name: 'scheme',
                label: 'Scheme',
                type: 'choice',
                required: true,
                options: toOptions([
                  'One stop shop',
                  'Local registration',
                  'Import scheme',
                ]),
              },
            ],
          },
        },
        {
          name: 'Company',
          schema: {
            fields: [
              {
                name: 'companyTaxNumber',
                label: 'Company tax number',
                type: 'text',
                required: true,
              },
              {
                name: 'expectedYearlySales',
                label: 'Expected yearly sales',
                type: 'number',
                min: 0,
                max: 1000000000,
              },
            ],
          },
        },
      ],
    },
  ],
);
