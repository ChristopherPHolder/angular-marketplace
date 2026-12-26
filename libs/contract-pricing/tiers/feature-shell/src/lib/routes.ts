import { ITEM_VIEWS } from '@marketplace/entities/item/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { TiersStore } from '@marketplace/contract-pricing/tiers/data-access';
import { PRICE_LIST_VIEWS } from '@marketplace/entities/price-list/ui';

/** Lower unit prices for larger quantities. */
export const routes = pagesOf(
  {
    domain: 'contract-pricing/tiers',
    access: 'permission',
    store: TiersStore,
    views: PRICE_LIST_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'volume-tiers',
      title: 'Volume tiers',
      intro: 'Products with tiered prices.',
      views: ITEM_VIEWS,
      all: 'items',
    },
    {
      page: 'detail',
      name: 'tier-table',
      title: 'Tier table',
    },
    {
      page: 'ask',
      name: 'define-volume-tiers',
      title: 'Define volume tiers',
      intro: 'Say from which quantity each price applies.',
      submit: 'Save the tiers',
      done: 'The tiers apply from the start date.',
      steps: [
        {
          name: 'Tiers',
          schema: {
            fields: [
              {
                name: 'productNumber',
                label: 'Product number',
                type: 'text',
                required: true,
              },
              {
                name: 'firstStepQuantity',
                label: 'First step quantity',
                type: 'number',
                required: true,
                min: 1,
                max: 100000,
              },
              {
                name: 'firstStepPrice',
                label: 'First step price',
                type: 'number',
                required: true,
                min: 0,
                max: 1000000,
              },
              {
                name: 'secondStepQuantity',
                label: 'Second step quantity',
                type: 'number',
                min: 1,
                max: 1000000,
              },
              {
                name: 'secondStepPrice',
                label: 'Second step price',
                type: 'number',
                min: 0,
                max: 1000000,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'tier-uptake',
      title: 'Tier uptake',
      intro: 'Which steps buyers actually reach.',
      notes: [
        { heading: 'Gaps', text: 'A step nobody reaches may be set too high.' },
      ],
    },
    {
      page: 'ask',
      name: 'simulate-a-tier-change',
      title: 'Simulate a tier change',
      intro: 'Try new steps on last year’s orders first.',
      submit: 'Simulate',
      done: 'Here is what would change.',
      steps: [
        {
          name: 'Trial',
          schema: {
            fields: [
              {
                name: 'productNumber',
                label: 'Product number',
                type: 'text',
                required: true,
              },
              {
                name: 'newStepQuantity',
                label: 'New step quantity',
                type: 'number',
                required: true,
                min: 1,
                max: 1000000,
              },
              {
                name: 'newStepPrice',
                label: 'New step price',
                type: 'number',
                required: true,
                min: 0,
                max: 1000000,
              },
            ],
          },
        },
      ],
    },
  ],
);
