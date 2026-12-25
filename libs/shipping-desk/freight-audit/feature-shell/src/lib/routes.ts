import { toOptions } from '@marketplace/core/forms/util';
import { CARRIER_VIEWS } from '@marketplace/entities/carrier/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { FreightAuditStore } from '@marketplace/shipping-desk/freight-audit/data-access';
import { INVOICE_VIEWS } from '@marketplace/entities/invoice/ui';

/** Checking what carriers bill. */
export const routes = pagesOf(
  {
    domain: 'shipping-desk/freight-audit',
    access: 'permission',
    store: FreightAuditStore,
    views: INVOICE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'carrier-invoices',
      title: 'Carrier invoices',
      intro: 'Bills from carriers and their state.',
      always: { kind: 'fees' },
    },
    {
      page: 'detail',
      name: 'carrier-invoice-check',
      title: 'Carrier invoice check',
    },
    {
      page: 'ask',
      name: 'dispute-a-surcharge',
      title: 'Dispute a surcharge',
      intro: 'Pay what was agreed, question the rest.',
      submit: 'Open the dispute',
      done: 'The carrier has our objection.',
      steps: [
        {
          name: 'Charge',
          schema: {
            fields: [
              {
                name: 'invoiceNumber',
                label: 'Invoice number',
                type: 'text',
                required: true,
              },
              {
                name: 'surcharge',
                label: 'Surcharge',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Fuel',
                  'Oversize',
                  'Remote area',
                  'Address correction',
                ]),
              },
            ],
          },
        },
        {
          name: 'Argument',
          schema: {
            fields: [
              {
                name: 'amountDispute',
                label: 'Amount in dispute',
                type: 'number',
                required: true,
                min: 0,
                max: 100000,
              },
              {
                name: 'whyWrong',
                label: 'Why it is wrong',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'billing-accuracy',
      title: 'Billing accuracy',
      intro: 'How often carriers bill what they quoted.',
      views: CARRIER_VIEWS,
      all: 'carriers',
    },
    {
      page: 'settings',
      name: 'set-audit-rules',
      title: 'Set audit rules',
      intro: 'Let the machine find the odd lines.',
      submit: 'Save the rules',
      done: 'New invoices are checked this way.',
      steps: [
        {
          name: 'Tolerance',
          schema: {
            fields: [
              {
                name: 'differenceAllowedPercent',
                label: 'Difference allowed in percent',
                type: 'number',
                required: true,
                min: 0,
                max: 20,
              },
              {
                name: 'flagDuplicateTracking',
                label: 'Flag duplicate tracking numbers',
                type: 'yes-no',
              },
            ],
          },
        },
        {
          name: 'Approval',
          schema: {
            fields: [
              {
                name: 'payByItself',
                label: 'Pay by itself below',
                type: 'number',
                min: 0,
                max: 100000,
              },
            ],
          },
        },
      ],
    },
  ],
);
