import { pagesOf } from '@marketplace/core/kinds/feature';
import { CollectionsAgencyStore } from '@marketplace/treasury/collections-agency/data-access';
import { INVOICE_VIEWS } from '@marketplace/entities/invoice/ui';

/** Debts handed to a collector. */
export const routes = pagesOf(
  {
    domain: 'treasury/collections-agency',
    access: 'permission',
    store: CollectionsAgencyStore,
    views: INVOICE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'collection-cases',
      title: 'Collection cases',
      intro: 'Invoices in collection.',
    },
    {
      page: 'detail',
      name: 'collection-case',
      title: 'Collection case',
    },
    {
      page: 'ask',
      name: 'hand-over-a-debt',
      title: 'Hand over a debt',
      intro: 'Give up chasing alone and ask a collector.',
      submit: 'Hand it over',
      done: 'The agency has the case.',
      steps: [
        {
          name: 'Debt',
          schema: {
            fields: [
              {
                name: 'invoiceNumber',
                label: 'Invoice number',
                type: 'text',
                required: true,
              },
              { name: 'agency', label: 'Agency', type: 'text', required: true },
              {
                name: 'lastReminderSent',
                label: 'Last reminder sent',
                type: 'date',
              },
              {
                name: 'noteCollector',
                label: 'Note for the collector',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'recovery-figures',
      title: 'Recovery figures',
      intro: 'How much comes back.',
      notes: [
        {
          heading: 'Age kills',
          text: 'A debt older than a year is rarely paid in full.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'record-a-repayment-plan',
      title: 'Record a repayment plan',
      intro: 'Note agreed instalments.',
      submit: 'Record the plan',
      done: 'The plan is on file.',
      steps: [
        {
          name: 'Plan',
          schema: {
            fields: [
              {
                name: 'debtorName',
                label: 'Debtor name',
                type: 'text',
                required: true,
              },
              {
                name: 'monthlyInstalment',
                label: 'Monthly instalment',
                type: 'number',
                required: true,
                min: 1,
                max: 1000000,
              },
              {
                name: 'firstPayment',
                label: 'First payment on',
                type: 'date',
                required: true,
              },
              {
                name: 'numberInstalments',
                label: 'Number of instalments',
                type: 'number',
                required: true,
                min: 1,
                max: 120,
              },
            ],
          },
        },
      ],
    },
  ],
);
