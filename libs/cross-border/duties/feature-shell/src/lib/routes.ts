import { CATEGORY_VIEWS } from '@marketplace/entities/category/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { DutiesStore } from '@marketplace/cross-border/duties/data-access';
import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';

/** Charges at the border, and the price after them. */
export const routes = pagesOf(
  {
    domain: 'cross-border/duties',
    access: 'permission',
    store: DutiesStore,
    views: BUSINESS_RULE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'duty-rates',
      title: 'Duty rates',
      intro: 'Rates by category and country.',
      views: CATEGORY_VIEWS,
      all: 'categories',
    },
    {
      page: 'detail',
      name: 'duty-rate',
      title: 'Duty rate',
    },
    {
      page: 'ask',
      name: 'add-a-duty-rate',
      title: 'Add a duty rate',
      intro: 'Enter a rate with where you found it.',
      submit: 'Add it',
      done: 'The rate is drafted for checking.',
      steps: [
        {
          name: 'Rate',
          schema: {
            fields: [
              {
                name: 'country',
                label: 'Country',
                type: 'text',
                required: true,
              },
              {
                name: 'category',
                label: 'Category',
                type: 'text',
                required: true,
              },
              {
                name: 'ratePercent',
                label: 'Rate in percent',
                type: 'number',
                required: true,
                min: 0,
                max: 200,
              },
            ],
          },
        },
        {
          name: 'Source',
          schema: {
            fields: [
              {
                name: 'validFrom',
                label: 'Valid from',
                type: 'date',
                required: true,
              },
              {
                name: 'whereComesFrom',
                label: 'Where it comes from',
                type: 'link',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'landed-cost',
      title: 'Landed cost',
      intro: 'What goods cost the buyer once everything is added.',
      views: CATEGORY_VIEWS,
      all: 'categories',
    },
    {
      page: 'ask',
      name: 'simulate-a-landed-cost',
      title: 'Simulate a landed cost',
      intro: 'Price, postage, duty and tax in one figure.',
      submit: 'Work it out',
      done: 'This is the price at the door.',
      steps: [
        {
          name: 'Goods',
          schema: {
            fields: [
              {
                name: 'category',
                label: 'Category',
                type: 'text',
                required: true,
              },
              {
                name: 'value',
                label: 'Value',
                type: 'number',
                required: true,
                min: 1,
                max: 1000000,
              },
            ],
          },
        },
        {
          name: 'Route',
          schema: {
            fields: [
              {
                name: 'fromCountry',
                label: 'From country',
                type: 'text',
                required: true,
              },
              {
                name: 'country',
                label: 'To country',
                type: 'text',
                required: true,
              },
              {
                name: 'shippingCost',
                label: 'Shipping cost',
                type: 'number',
                min: 0,
                max: 10000,
              },
            ],
          },
        },
      ],
    },
  ],
);
