import { COLLECTION_VIEWS } from '@marketplace/entities/collection/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { BrandStoresStore } from '@marketplace/merchandising/brand-stores/data-access';
import { COMPANY_VIEWS } from '@marketplace/entities/company/ui';

/** A corner of the market that belongs to one brand. */
export const routes = pagesOf(
  {
    domain: 'merchandising/brand-stores',
    access: 'permission',
    store: BrandStoresStore,
    views: COMPANY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'brand-stores',
      title: 'Brand stores',
      intro: 'Brands with their own front door.',
    },
    {
      page: 'detail',
      name: 'brand-store',
      title: 'Brand store',
    },
    {
      page: 'ask',
      name: 'open-a-brand-store',
      title: 'Open a brand store',
      intro: 'Give a brand its own page with its own order.',
      submit: 'Request the store',
      done: 'We check the brand and write within two days.',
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
                name: 'companyNumber',
                label: 'Company number',
                type: 'text',
                required: true,
              },
              { name: 'website', label: 'Website', type: 'link' },
            ],
          },
        },
        {
          name: 'Store',
          schema: {
            fields: [
              {
                name: 'brandAbout',
                label: 'What the brand is about',
                type: 'long-text',
              },
              { name: 'wantedOpening', label: 'Wanted opening', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'brand-traffic',
      title: 'Brand traffic',
      intro: 'Where visitors to brand stores come from and what they buy.',
      views: COLLECTION_VIEWS,
      all: 'collections',
    },
    {
      page: 'ask',
      name: 'arrange-brand-modules',
      title: 'Arrange brand modules',
      intro: 'Decide what a visitor to the brand sees first.',
      submit: 'Save the order',
      done: 'The store shows the new order.',
      steps: [
        {
          name: 'Store',
          schema: {
            fields: [
              {
                name: 'brandName',
                label: 'Brand name',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Modules',
          schema: {
            fields: [
              {
                name: 'firstModule',
                label: 'First module',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Story',
                  'New arrivals',
                  'Bestsellers',
                  'Offers',
                ]),
              },
              {
                name: 'secondModule',
                label: 'Second module',
                type: 'choice',
                options: toOptions([
                  'Story',
                  'New arrivals',
                  'Bestsellers',
                  'Offers',
                ]),
              },
              {
                name: 'thirdModule',
                label: 'Third module',
                type: 'choice',
                options: toOptions([
                  'Story',
                  'New arrivals',
                  'Bestsellers',
                  'Offers',
                ]),
              },
            ],
          },
        },
      ],
    },
  ],
);
