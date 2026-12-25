import { ITEM_VIEWS } from '@marketplace/entities/item/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { BrandRegistryStore } from '@marketplace/catalog-ops/brand-registry/data-access';
import { COMPANY_VIEWS } from '@marketplace/entities/company/ui';

/** Protecting brands from misuse. */
export const routes = pagesOf(
  {
    domain: 'catalog-ops/brand-registry',
    access: 'permission',
    store: BrandRegistryStore,
    views: COMPANY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'registered-brands',
      title: 'Registered brands',
      intro: 'Brands registered and who owns them.',
    },
    {
      page: 'detail',
      name: 'registered-brand',
      title: 'Registered brand',
    },
    {
      page: 'ask',
      name: 'register-a-brand',
      title: 'Register a brand',
      intro: 'Protect your brand name on this market.',
      submit: 'Register it',
      done: 'Your claim is being checked.',
      steps: [
        {
          name: 'Brand',
          schema: {
            fields: [
              {
                name: 'brandName',
                label: 'Brand name',
                type: 'text',
                required: true,
              },
              {
                name: 'trademarkNumber',
                label: 'Trademark number',
                type: 'text',
                required: true,
              },
              {
                name: 'countryRegistration',
                label: 'Country of registration',
                type: 'text',
                required: true,
              },
              { name: 'website', label: 'Website', type: 'link' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'brand-usage',
      title: 'Brand usage',
      intro: 'Where your brand appears.',
      views: ITEM_VIEWS,
      all: 'items',
      notes: [
        {
          heading: 'Allow your resellers',
          text: 'Authorising honest sellers avoids false alarms.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'report-a-brand-misuse',
      title: 'Report a brand misuse',
      intro: 'Spotted a fake or an unauthorised seller?',
      submit: 'Send the report',
      done: 'Received. We look at it within a day.',
      steps: [
        {
          name: 'Report',
          schema: {
            fields: [
              {
                name: 'brandName',
                label: 'Brand name',
                type: 'text',
                required: true,
              },
              {
                name: 'linkListing',
                label: 'Link to the listing',
                type: 'link',
                required: true,
              },
              {
                name: 'kind',
                label: 'Kind',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Fake product',
                  'Wrong use of name',
                  'Stolen pictures',
                ]),
              },
              { name: 'details', label: 'Details', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
