import { COMPANY_VIEWS } from '@marketplace/entities/company/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CustomerPricesStore } from '@marketplace/contract-pricing/customer-prices/data-access';
import { PRICE_LIST_VIEWS } from '@marketplace/entities/price-list/ui';

/** Prices agreed with one customer. */
export const routes = pagesOf(
  {
    domain: 'contract-pricing/customer-prices',
    access: 'permission',
    store: CustomerPricesStore,
    views: PRICE_LIST_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'customer-prices',
      title: 'Customer prices',
      intro: 'Customers with their own prices.',
      views: COMPANY_VIEWS,
      all: 'companies',
    },
    {
      page: 'detail',
      name: 'customer-price-sheet',
      title: 'Customer price sheet',
    },
    {
      page: 'ask',
      name: 'add-a-customer-price',
      title: 'Add a customer price',
      intro: 'Set a special price for one customer and product.',
      submit: 'Save the price',
      done: 'The price applies to their next order.',
      steps: [
        {
          name: 'Price',
          schema: {
            fields: [
              {
                name: 'customer',
                label: 'Customer',
                type: 'text',
                required: true,
              },
              {
                name: 'productNumber',
                label: 'Product number',
                type: 'text',
                required: true,
              },
              {
                name: 'price',
                label: 'Price',
                type: 'number',
                required: true,
                min: 0,
                max: 1000000,
              },
              { name: 'validUntil', label: 'Valid until', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'customer-margin',
      title: 'Customer margin',
      intro: 'How much margin each customer’s prices leave.',
      notes: [
        {
          heading: 'Check the floor',
          text: 'Special prices should still pass the price floor.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'import-customer-prices',
      title: 'Import customer prices',
      intro: 'Load many prices from a spreadsheet.',
      submit: 'Start the import',
      done: 'We are checking the rows.',
      steps: [
        {
          name: 'File',
          schema: {
            fields: [
              {
                name: 'linkSpreadsheet',
                label: 'Link to the spreadsheet',
                type: 'link',
                required: true,
              },
              {
                name: 'customer',
                label: 'Customer',
                type: 'text',
                required: true,
              },
              {
                name: 'replaceExistingPrices',
                label: 'Replace existing prices',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
