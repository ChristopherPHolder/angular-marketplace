import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { TaxReportsStore } from '@marketplace/earnings/tax-reports/data-access';
import { INVOICE_VIEWS } from '@marketplace/entities/invoice/ui';

/** What the tax office needs. */
export const routes = pagesOf(
  {
    domain: 'earnings/tax-reports',
    access: 'permission',
    store: TaxReportsStore,
    views: INVOICE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'tax-reports',
      title: 'Tax reports',
      intro: 'A report for each quarter.',
      always: { kind: 'fees' },
    },
    {
      page: 'settings',
      name: 'tax-details',
      title: 'Tax details',
      intro: 'We put it on your reports and invoices.',
      submit: 'Save',
      done: 'Saved. It is on every report from now on.',
      steps: [
        {
          name: 'You',
          schema: {
            fields: [
              {
                name: 'taxNumber',
                label: 'Tax number',
                type: 'text',
                required: true,
              },
              {
                name: 'country',
                label: 'Country',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Austria',
                  'France',
                  'Germany',
                  'Italy',
                  'Netherlands',
                ]),
              },
              {
                name: 'iAmSmall',
                label: 'I am a small business',
                type: 'yes-no',
              },
            ],
          },
        },
        {
          name: 'Office',
          schema: {
            fields: [
              { name: 'taxOffice', label: 'Tax office', type: 'text' },
              {
                name: 'reportsGo',
                label: 'Reports go to',
                type: 'email',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
