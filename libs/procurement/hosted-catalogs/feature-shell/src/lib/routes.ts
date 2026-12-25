import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { HostedCatalogsStore } from '@marketplace/procurement/hosted-catalogs/data-access';
import { CATALOG_VIEWS } from '@marketplace/entities/catalog/ui';

/** Catalogs that suppliers or buyers upload and keep here. */
export const routes = pagesOf(
  {
    domain: 'procurement/hosted-catalogs',
    access: 'signed-in',
    store: HostedCatalogsStore,
    views: CATALOG_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'hosted-catalogs',
      title: 'Hosted catalogs',
      intro: 'Every uploaded catalog, its age and its state.',
    },
    {
      page: 'detail',
      name: 'hosted-catalog',
      title: 'Hosted catalog',
    },
    {
      page: 'ask',
      name: 'upload-a-catalog',
      title: 'Upload a catalog',
      intro: 'A spreadsheet or catalog file with one row for each product.',
      submit: 'Start the upload',
      done: 'We are reading the file. You will hear about rows that fail.',
      steps: [
        {
          name: 'File',
          schema: {
            fields: [
              {
                name: 'nameCatalog',
                label: 'Name of the catalog',
                type: 'text',
                required: true,
              },
              {
                name: 'linkFile',
                label: 'Link to the file',
                type: 'link',
                required: true,
              },
              {
                name: 'format',
                label: 'Format',
                type: 'choice',
                options: toOptions(['Spreadsheet', 'BMEcat', 'CIF']),
              },
            ],
          },
        },
        {
          name: 'Validity',
          schema: {
            fields: [
              {
                name: 'validFrom',
                label: 'Valid from',
                type: 'date',
                required: true,
              },
              { name: 'validUntil', label: 'Valid until', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'catalog-coverage',
      title: 'Catalog coverage',
      intro: 'Which needs are covered, and where people still shop outside.',
      notes: [
        {
          heading: 'Gaps',
          text: 'A category with many free-text requests usually needs a catalog.',
        },
      ],
    },
    {
      page: 'settings',
      name: 'map-catalog-columns',
      title: 'Map catalog columns',
      intro: 'Tell us which column means what.',
      submit: 'Save the columns',
      done: 'Saved. The next upload reads them this way.',
      steps: [
        {
          name: 'Columns',
          schema: {
            fields: [
              {
                name: 'articleNumberColumn',
                label: 'Article number column',
                type: 'text',
                required: true,
              },
              {
                name: 'nameColumn',
                label: 'Name column',
                type: 'text',
                required: true,
              },
              {
                name: 'priceColumn',
                label: 'Price column',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Extras',
          schema: {
            fields: [
              { name: 'unitColumn', label: 'Unit column', type: 'text' },
              {
                name: 'categoryColumn',
                label: 'Category column',
                type: 'text',
              },
              {
                name: 'firstRowHeader',
                label: 'First row is a header',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
