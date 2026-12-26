import { toOptions } from '@marketplace/core/forms/util';
import { COMPANY_VIEWS } from '@marketplace/entities/company/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CatalogsStore } from '@marketplace/contract-pricing/catalogs/data-access';
import { CATALOG_VIEWS } from '@marketplace/entities/catalog/ui';

/** Catalogs each account is allowed to see. */
export const routes = pagesOf(
  {
    domain: 'contract-pricing/catalogs',
    access: 'permission',
    store: CatalogsStore,
    views: CATALOG_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'assigned-catalogs',
      title: 'Assigned catalogs',
      intro: 'Catalogs and the accounts that get them.',
    },
    {
      page: 'detail',
      name: 'assigned-catalog',
      title: 'Assigned catalog',
    },
    {
      page: 'ask',
      name: 'build-an-assigned-catalog',
      title: 'Build an assigned catalog',
      intro: 'Pick what a group of accounts may buy.',
      submit: 'Build it',
      done: 'The catalog is built. Assign it next.',
      steps: [
        {
          name: 'Catalog',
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
                name: 'startFrom',
                label: 'Start from',
                type: 'choice',
                required: true,
                options: toOptions([
                  'All products',
                  'A category',
                  'A price list',
                ]),
              },
              {
                name: 'hideProductsWithout',
                label: 'Hide products without stock',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'catalog-visibility',
      title: 'Catalog visibility',
      intro: 'Which accounts see what, and who has none.',
      views: COMPANY_VIEWS,
      all: 'companies',
      notes: [
        {
          heading: 'Empty views',
          text: 'An account without a catalog sees list prices.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'assign-a-catalog-to-accounts',
      title: 'Assign a catalog to accounts',
      intro: 'Give accounts their range of products.',
      submit: 'Assign it',
      done: 'Assigned. They see it from the start date.',
      steps: [
        {
          name: 'Assign',
          schema: {
            fields: [
              {
                name: 'catalogName',
                label: 'Catalog name',
                type: 'text',
                required: true,
              },
              {
                name: 'accountNamesOne',
                label: 'Account names, one per line',
                type: 'long-text',
                required: true,
              },
              { name: 'from', label: 'From', type: 'date', required: true },
            ],
          },
        },
      ],
    },
  ],
);
