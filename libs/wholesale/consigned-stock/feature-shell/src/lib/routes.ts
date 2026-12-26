import { pagesOf } from '@marketplace/core/kinds/feature';
import { ConsignedStockStore } from '@marketplace/wholesale/consigned-stock/data-access';
import { CONSIGNMENT_VIEWS } from '@marketplace/entities/consignment/ui';

/** Goods that sit with dealers but are still ours. */
export const routes = pagesOf(
  {
    domain: 'wholesale/consigned-stock',
    access: 'permission',
    store: ConsignedStockStore,
    views: CONSIGNMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'stock-at-dealers',
      title: 'Stock at dealers',
      intro: 'Every consignment, where it is and what has sold.',
    },
    {
      page: 'detail',
      name: 'dealer-consignment',
      title: 'Dealer consignment',
    },
    {
      page: 'ask',
      name: 'place-consigned-stock',
      title: 'Place consigned stock',
      intro: 'Lend goods to a dealer who pays when they sell.',
      submit: 'Arrange the delivery',
      done: 'The consignment is planned. The dealer confirms on arrival.',
      steps: [
        {
          name: 'Goods',
          schema: {
            fields: [
              {
                name: 'dealerNumber',
                label: 'Dealer number',
                type: 'text',
                required: true,
              },
              {
                name: 'articlesQuantities',
                label: 'Articles and quantities',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Terms',
          schema: {
            fields: [
              {
                name: 'commissionPercent',
                label: 'Commission in percent',
                type: 'number',
                required: true,
                min: 0,
                max: 80,
              },
              {
                name: 'countAgainAfter',
                label: 'Count again after how many days',
                type: 'number',
                min: 7,
                max: 365,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'consignment-turnover',
      title: 'Consignment turnover',
      intro: 'How fast consigned goods sell, dealer by dealer.',
    },
    {
      page: 'ask',
      name: 'report-consigned-sales',
      title: 'Report consigned sales',
      intro: 'Tell us what left your shelves since the last report.',
      submit: 'Report the sales',
      done: 'Thank you. The invoice for the sold pieces follows.',
      steps: [
        {
          name: 'Sales',
          schema: {
            fields: [
              {
                name: 'consignmentNumber',
                label: 'Consignment number',
                type: 'text',
                required: true,
              },
              {
                name: 'piecesSold',
                label: 'Pieces sold',
                type: 'number',
                required: true,
                min: 1,
                max: 10000,
              },
              {
                name: 'soldUp',
                label: 'Sold up to',
                type: 'date',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Remarks',
          schema: {
            fields: [
              {
                name: 'damagedMissingPieces',
                label: 'Damaged or missing pieces',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
