import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/catalog-ops/home/data-access';
import { ITEM_VIEWS } from '@marketplace/entities/item/ui';

/** Loading many products and keeping them healthy. */
export const routes = pagesOf(
  {
    domain: 'catalog-ops/home',
    access: 'permission',
    store: HomeStore,
    views: ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'catalog-batches',
      title: 'Catalog batches',
      intro: 'Uploads and their results.',
    },
    {
      page: 'detail',
      name: 'catalog-batch',
      title: 'Catalog batch',
      related: { views: LISTING_VIEWS, all: 'listings' },
    },
    {
      page: 'ask',
      name: 'upload-products',
      title: 'Upload products',
      intro: 'Add many products from one file.',
      submit: 'Start the upload',
      done: 'We are checking your rows.',
      about: 'listing',
      steps: [
        {
          name: 'File',
          schema: {
            fields: [
              {
                name: 'batchName',
                label: 'Batch name',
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
                options: toOptions(['Spreadsheet', 'CSV', 'XML']),
              },
              {
                name: 'publishWhenValid',
                label: 'Publish when valid',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'catalog-health',
      title: 'Catalog health',
      intro: 'Products live, incomplete and failing.',
      views: LISTING_VIEWS,
      all: 'listings',
      notes: [
        {
          heading: 'Fix the cause',
          text: 'One wrong column can reject thousands of rows.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'retry-a-batch',
      title: 'Retry a batch',
      intro: 'Run the rejected rows again after a fix.',
      submit: 'Retry',
      done: 'The failed rows are running again.',
      about: 'listing',
      steps: [
        {
          name: 'Retry',
          schema: {
            fields: [
              {
                name: 'batchName',
                label: 'Batch name',
                type: 'text',
                required: true,
              },
              {
                name: 'whichRows',
                label: 'Which rows?',
                type: 'choice',
                options: toOptions(['All rejected', 'Only corrected']),
              },
            ],
          },
        },
      ],
    },
  ],
);
