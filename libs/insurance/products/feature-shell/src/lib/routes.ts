import { toOptions } from '@marketplace/core/forms/util';
import { COVER_VIEWS } from '@marketplace/entities/cover/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ProductsStore } from '@marketplace/insurance/products/data-access';
import { PLAN_VIEWS } from '@marketplace/entities/plan/ui';

/** The kinds of cover on offer. */
export const routes = pagesOf(
  {
    domain: 'insurance/products',
    access: 'permission',
    store: ProductsStore,
    views: PLAN_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'cover-products',
      title: 'Cover products',
      intro: 'What buyers can add to a purchase.',
    },
    {
      page: 'detail',
      name: 'cover-product',
      title: 'Cover product',
    },
    {
      page: 'ask',
      name: 'design-a-cover-product',
      title: 'Design a cover product',
      intro: 'Cover one risk, and say it clearly.',
      submit: 'Save the draft',
      done: 'The draft goes to underwriting.',
      steps: [
        {
          name: 'Product',
          schema: {
            fields: [
              {
                name: 'name',
                label: 'Name',
                type: 'text',
                required: true,
                autocomplete: 'name',
              },
              {
                name: 'protects',
                label: 'Protects',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Damage',
                  'Theft',
                  'Extended warranty',
                  'Delivery',
                  'Travel',
                ]),
              },
            ],
          },
        },
        {
          name: 'Price',
          schema: {
            fields: [
              {
                name: 'premiumPerMonth',
                label: 'Premium per month',
                type: 'number',
                required: true,
                min: 0,
                max: 1000,
              },
              {
                name: 'excess',
                label: 'Excess',
                type: 'number',
                min: 0,
                max: 1000,
              },
              {
                name: 'termMonths',
                label: 'Term in months',
                type: 'number',
                required: true,
                min: 1,
                max: 60,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'product-performance',
      title: 'Product performance',
      intro: 'Sales, claims and margin per product.',
      views: COVER_VIEWS,
      all: 'covers',
    },
    {
      page: 'ask',
      name: 'set-exclusions',
      title: 'Set exclusions',
      intro: 'Say what is not covered, before it matters.',
      submit: 'Save the exclusions',
      done: 'New covers carry these exclusions.',
      steps: [
        {
          name: 'Exclusions',
          schema: {
            fields: [
              {
                name: 'productName',
                label: 'Product name',
                type: 'text',
                required: true,
              },
              {
                name: 'notCovered',
                label: 'Not covered',
                type: 'long-text',
                required: true,
              },
              {
                name: 'appliesFrom',
                label: 'Applies from',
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
