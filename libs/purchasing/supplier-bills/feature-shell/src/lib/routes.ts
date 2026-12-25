import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SupplierBillsStore } from '@marketplace/purchasing/supplier-bills/data-access';
import { INVOICE_VIEWS } from '@marketplace/entities/invoice/ui';

/** What suppliers charge. */
export const routes = pagesOf(
  {
    domain: 'purchasing/supplier-bills',
    access: 'permission',
    store: SupplierBillsStore,
    views: INVOICE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'supplier-bills',
      title: 'Supplier bills',
      intro: 'Bills by due date, with the overdue ones marked.',
      always: { kind: 'purchase' },
    },
    {
      page: 'ask',
      name: 'check-a-supplier-bill',
      title: 'Check a supplier bill',
      intro: 'Compare it with the order and the delivery note.',
      submit: 'Release it',
      done: 'Released for payment.',
      steps: [
        {
          name: 'Which',
          schema: {
            fields: [
              {
                name: 'billNumber',
                label: 'Bill number',
                type: 'text',
                required: true,
              },
              {
                name: 'orderNumber',
                label: 'Order number',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Check',
          schema: {
            fields: [
              {
                name: 'amountBill',
                label: 'Amount on the bill',
                type: 'number',
                required: true,
                min: 0,
                max: 10000000,
              },
              {
                name: 'everythingMatch',
                label: 'Does everything match?',
                type: 'choice',
                required: true,
                options: toOptions(['Yes', 'Price differs', 'Goods missing']),
              },
              { name: 'wrong', label: 'What is wrong', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
