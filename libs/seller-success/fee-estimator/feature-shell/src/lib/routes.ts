import { pagesOf } from '@marketplace/core/kinds/feature';
import { FeeEstimatorStore } from '@marketplace/seller-success/fee-estimator/data-access';
import { CATEGORY_VIEWS } from '@marketplace/entities/category/ui';

/** Knowing the costs before selling. */
export const routes = pagesOf(
  {
    domain: 'seller-success/fee-estimator',
    access: 'signed-in',
    store: FeeEstimatorStore,
    views: CATEGORY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'fee-schedules',
      title: 'Fee schedules',
      intro: 'Fees for each category.',
    },
    {
      page: 'detail',
      name: 'fee-schedule',
      title: 'Fee schedule',
    },
    {
      page: 'ask',
      name: 'estimate-my-fees',
      title: 'Estimate my fees',
      intro: 'Put in a price and see what remains.',
      submit: 'Show the fees',
      done: 'Here is what you would keep.',
      steps: [
        {
          name: 'Sale',
          schema: {
            fields: [
              {
                name: 'category',
                label: 'Category',
                type: 'text',
                required: true,
              },
              {
                name: 'sellingPrice',
                label: 'Selling price',
                type: 'number',
                required: true,
                min: 1,
                max: 10000000,
              },
              {
                name: 'shippingCharged',
                label: 'Shipping charged',
                type: 'number',
                min: 0,
                max: 100000,
              },
              {
                name: 'itemsPerMonth',
                label: 'Items per month',
                type: 'number',
                min: 1,
                max: 100000,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'fee-breakdown',
      title: 'Fee breakdown',
      intro: 'What each part of a fee pays for.',
      notes: [
        {
          heading: 'Volume matters',
          text: 'Higher plans lower the share once you sell enough.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'compare-selling-plans',
      title: 'Compare selling plans',
      intro: 'Find the plan that costs you least.',
      submit: 'Compare plans',
      done: 'This plan fits you best.',
      steps: [
        {
          name: 'Volume',
          schema: {
            fields: [
              {
                name: 'salesPerMonth',
                label: 'Sales per month',
                type: 'number',
                required: true,
                min: 0,
                max: 10000000,
              },
              {
                name: 'listings',
                label: 'Listings',
                type: 'number',
                required: true,
                min: 1,
                max: 1000000,
              },
              {
                name: 'useAdvertising',
                label: 'Use advertising',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
