import { ITEM_VIEWS } from '@marketplace/entities/item/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { MediaIntakeStore } from '@marketplace/catalog-ops/media-intake/data-access';
import { MEDIA_ASSET_VIEWS } from '@marketplace/entities/media-asset/ui';

/** Pictures coming in for products. */
export const routes = pagesOf(
  {
    domain: 'catalog-ops/media-intake',
    access: 'permission',
    store: MediaIntakeStore,
    views: MEDIA_ASSET_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'image-batches',
      title: 'Image batches',
      intro: 'Images received and their processing state.',
    },
    {
      page: 'detail',
      name: 'image-review',
      title: 'Image review',
    },
    {
      page: 'create',
      name: 'upload-product-images',
      title: 'Upload product images',
      intro: 'Add pictures to products.',
      submit: 'Upload',
      done: 'Uploaded. Processing has started.',
    },
    {
      page: 'overview',
      name: 'image-coverage',
      title: 'Image coverage',
      intro: 'Products without enough pictures.',
      views: ITEM_VIEWS,
      all: 'items',
      notes: [
        {
          heading: 'Plain background',
          text: 'Clean pictures sell and pass checks more often.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'crop-and-tag-images',
      title: 'Crop and tag images',
      intro: 'Trim and label pictures in one step.',
      submit: 'Apply',
      done: 'The images are being updated.',
      steps: [
        {
          name: 'Edit',
          schema: {
            fields: [
              {
                name: 'folderBatch',
                label: 'Folder or batch',
                type: 'text',
                required: true,
              },
              {
                name: 'crop',
                label: 'Crop',
                type: 'choice',
                options: toOptions(['Square', 'Portrait', 'Keep']),
              },
              { name: 'tags', label: 'Tags', type: 'text' },
              {
                name: 'removeBackground',
                label: 'Remove background',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
