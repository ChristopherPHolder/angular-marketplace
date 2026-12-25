import { CARRIER_VIEWS } from '@marketplace/entities/carrier/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CheckoutOptionsStore } from '@marketplace/shipping-desk/checkout-options/data-access';
import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';

/** The delivery choices a buyer sees. */
export const routes = pagesOf(
  {
    domain: 'shipping-desk/checkout-options',
    access: 'permission',
    store: CheckoutOptionsStore,
    views: BUSINESS_RULE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'delivery-options',
      title: 'Delivery options',
      intro: 'What checkout offers, and when.',
      views: CARRIER_VIEWS,
      all: 'carriers',
    },
    {
      page: 'detail',
      name: 'delivery-option',
      title: 'Delivery option',
    },
    {
      page: 'ask',
      name: 'create-a-delivery-option',
      title: 'Create a delivery option',
      intro: 'A promise you can keep, at a price you can name.',
      submit: 'Create it',
      done: 'The option is a draft.',
      steps: [
        {
          name: 'Option',
          schema: {
            fields: [
              {
                name: 'nameShownBuyers',
                label: 'Name shown to buyers',
                type: 'text',
                required: true,
              },
              {
                name: 'carrier',
                label: 'Carrier',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Promise',
          schema: {
            fields: [
              {
                name: 'daysArrive',
                label: 'Days to arrive',
                type: 'number',
                required: true,
                min: 0,
                max: 30,
              },
              {
                name: 'price',
                label: 'Price',
                type: 'number',
                required: true,
                min: 0,
                max: 1000,
              },
              {
                name: 'freeAbove',
                label: 'Free above',
                type: 'number',
                min: 0,
                max: 10000,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'option-uptake',
      title: 'Option uptake',
      intro: 'Which choices buyers take, and what they skip.',
      views: CARRIER_VIEWS,
      all: 'carriers',
    },
    {
      page: 'ask',
      name: 'order-options-at-checkout',
      title: 'Order options at checkout',
      intro: 'What comes first is chosen most.',
      submit: 'Save the order',
      done: 'Buyers see the new order.',
      steps: [
        {
          name: 'Order',
          schema: {
            fields: [
              {
                name: 'firstChoice',
                label: 'First choice',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Cheapest',
                  'Fastest',
                  'Pickup',
                  'Greenest',
                ]),
              },
              {
                name: 'secondChoice',
                label: 'Second choice',
                type: 'choice',
                options: toOptions([
                  'Cheapest',
                  'Fastest',
                  'Pickup',
                  'Greenest',
                ]),
              },
              {
                name: 'preselectFirst',
                label: 'Preselect the first',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
