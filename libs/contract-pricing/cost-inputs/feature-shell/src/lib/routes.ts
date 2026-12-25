import { SUPPLIER_PRICE_VIEWS } from '@marketplace/entities/supplier-price/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CostInputsStore } from '@marketplace/contract-pricing/cost-inputs/data-access';
import { ITEM_VIEWS } from '@marketplace/entities/item/ui';

/** What products cost you, the base of every margin. */
export const routes = pagesOf(
  {
    domain: 'contract-pricing/cost-inputs',
    access: 'permission',
    store: CostInputsStore,
    views: ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'cost-records',
      title: 'Cost records',
      intro: 'Purchase prices by product and supplier.',
      views: SUPPLIER_PRICE_VIEWS,
      all: 'supplierPrices',
    },
    {
      page: 'detail',
      name: 'cost-record',
      title: 'Cost record',
      views: SUPPLIER_PRICE_VIEWS,
      one: 'supplierPrice',
      all: 'supplierPrices',
    },
    {
      page: 'ask',
      name: 'update-costs',
      title: 'Update costs',
      intro: 'Change what a product costs you.',
      submit: 'Update',
      done: 'Updated. Margins are recalculated.',
      steps: [
        {
          name: 'Cost',
          schema: {
            fields: [
              {
                name: 'productNumber',
                label: 'Product number',
                type: 'text',
                required: true,
              },
              {
                name: 'newCost',
                label: 'New cost',
                type: 'number',
                required: true,
                min: 0,
                max: 1000000,
              },
              {
                name: 'validFrom',
                label: 'Valid from',
                type: 'date',
                required: true,
              },
              {
                name: 'source',
                label: 'Source',
                type: 'choice',
                options: toOptions(['Quote', 'Invoice', 'Estimate']),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'margin-by-item',
      title: 'Margin by item',
      intro: 'Margin for each product, the thinnest first.',
      notes: [
        {
          heading: 'Old costs',
          text: 'A stale cost makes every margin figure wrong.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'upload-a-cost-file',
      title: 'Upload a cost file',
      intro: 'Bring new costs from a supplier list.',
      submit: 'Start the upload',
      done: 'We are reading the file.',
      steps: [
        {
          name: 'File',
          schema: {
            fields: [
              {
                name: 'supplier',
                label: 'Supplier',
                type: 'text',
                required: true,
              },
              {
                name: 'linkFile',
                label: 'Link to the file',
                type: 'link',
                required: true,
              },
              {
                name: 'validFrom',
                label: 'Valid from',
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
