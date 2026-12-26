import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { TaxCollectionStore } from '@marketplace/commissions/tax-collection/data-access';
import { LEDGER_ENTRY_VIEWS } from '@marketplace/entities/ledger-entry/ui';

/** Tax we collect as the marketplace. */
export const routes = pagesOf(
  {
    domain: 'commissions/tax-collection',
    access: 'permission',
    store: TaxCollectionStore,
    views: LEDGER_ENTRY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'marketplace-tax-lines',
      title: 'Marketplace tax lines',
      intro: 'Every tax amount booked on sales.',
    },
    {
      page: 'detail',
      name: 'tax-line',
      title: 'Tax line',
    },
    {
      page: 'ask',
      name: 'set-a-tax-responsibility',
      title: 'Set a tax responsibility',
      intro: 'Say when we, and not the seller, must collect.',
      submit: 'Save the responsibility',
      done: 'The rule is saved and used for new sales.',
      steps: [
        {
          name: 'Where',
          schema: {
            fields: [
              {
                name: 'country',
                label: 'Country',
                type: 'choice',
                required: true,
                options: toOptions(['Austria', 'Germany', 'France', 'Italy']),
              },
              {
                name: 'appliesFrom',
                label: 'Applies from',
                type: 'date',
                required: true,
              },
            ],
          },
        },
        {
          name: 'When',
          schema: {
            fields: [
              {
                name: 'weCollect',
                label: 'We collect for',
                type: 'choices',
                required: true,
                options: toOptions([
                  'Imports from outside the union',
                  'Sellers abroad',
                  'Digital goods',
                ]),
              },
              { name: 'legalBasis', label: 'Legal basis', type: 'long-text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'collected-tax',
      title: 'Collected tax',
      intro: 'What is owed to which country.',
    },
    {
      page: 'ask',
      name: 'file-a-marketplace-return',
      title: 'File a marketplace return',
      intro: 'One return per country and period.',
      submit: 'File the return',
      done: 'The return is recorded as filed.',
      steps: [
        {
          name: 'Return',
          schema: {
            fields: [
              {
                name: 'country',
                label: 'Country',
                type: 'choice',
                required: true,
                options: toOptions(['Austria', 'Germany', 'France', 'Italy']),
              },
              {
                name: 'period',
                label: 'Period',
                type: 'choice',
                required: true,
                options: toOptions(['Last month', 'Last quarter', 'Last year']),
              },
            ],
          },
        },
        {
          name: 'Filing',
          schema: {
            fields: [
              {
                name: 'amountDeclaredEuro',
                label: 'Amount declared in euro',
                type: 'number',
                required: true,
                min: 0,
                max: 100000000,
              },
              {
                name: 'filingReference',
                label: 'Filing reference',
                type: 'text',
                required: true,
              },
              {
                name: 'filed',
                label: 'Filed on',
                type: 'date',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
