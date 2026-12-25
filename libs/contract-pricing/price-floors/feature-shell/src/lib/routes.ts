import { ITEM_VIEWS } from '@marketplace/entities/item/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PriceFloorsStore } from '@marketplace/contract-pricing/price-floors/data-access';
import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';

/** The lowest prices anyone may quote. */
export const routes = pagesOf(
  {
    domain: 'contract-pricing/price-floors',
    access: 'permission',
    store: PriceFloorsStore,
    views: BUSINESS_RULE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'price-floors',
      title: 'Price floors',
      intro: 'Floors by product and category.',
    },
    {
      page: 'detail',
      name: 'price-floor',
      title: 'Price floor',
    },
    {
      page: 'ask',
      name: 'set-a-price-floor',
      title: 'Set a price floor',
      intro: 'Protect the margin with a hard lower limit.',
      submit: 'Set the floor',
      done: 'Quotes below it are stopped from now on.',
      steps: [
        {
          name: 'Floor',
          schema: {
            fields: [
              {
                name: 'productCategory',
                label: 'Product or category',
                type: 'text',
                required: true,
              },
              {
                name: 'lowestPrice',
                label: 'Lowest price',
                type: 'number',
                min: 0,
                max: 1000000,
              },
              {
                name: 'lowestMarginPercent',
                label: 'Lowest margin in percent',
                type: 'number',
                min: 0,
                max: 90,
              },
              {
                name: 'reason',
                label: 'Reason',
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
      name: 'floor-breaches',
      title: 'Floor breaches',
      intro: 'Products quoted or sold below their floor.',
      views: ITEM_VIEWS,
      all: 'items',
      notes: [
        {
          heading: 'Look for patterns',
          text: 'Many breaches on one product mean the floor may be wrong.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'request-a-floor-exception',
      title: 'Request a floor exception',
      intro: 'Ask to go lower for one deal.',
      submit: 'Request it',
      done: 'The request is with the pricing lead.',
      steps: [
        {
          name: 'Exception',
          schema: {
            fields: [
              {
                name: 'productNumber',
                label: 'Product number',
                type: 'text',
                required: true,
              },
              {
                name: 'requestedPrice',
                label: 'Requested price',
                type: 'number',
                required: true,
                min: 0,
                max: 1000000,
              },
              {
                name: 'customer',
                label: 'Customer',
                type: 'text',
                required: true,
              },
              {
                name: 'whyWorth',
                label: 'Why it is worth it',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
