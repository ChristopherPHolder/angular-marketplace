import { pagesOf } from '@marketplace/core/kinds/feature';
import { PicturesStore } from '@marketplace/product-data/pictures/data-access';
import { MEDIA_ASSET_VIEWS } from '@marketplace/entities/media-asset/ui';

/** Pictures of items. */
export const routes = pagesOf(
  {
    domain: 'product-data/pictures',
    access: 'permission',
    store: PicturesStore,
    views: MEDIA_ASSET_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'item-pictures',
      title: 'Item pictures',
      intro: 'Pictures that are ready to be used.',
      always: { kind: 'image' },
    },
    {
      page: 'ask',
      name: 'assign-pictures',
      title: 'Assign pictures',
      intro: 'A plain background and good light sell best.',
      submit: 'Assign them',
      done: 'Assigned. The first one is the main picture.',
      steps: [
        {
          name: 'Which',
          schema: {
            fields: [
              {
                name: 'itemNumber',
                label: 'Item number',
                type: 'text',
                required: true,
              },
              {
                name: 'fileNames',
                label: 'File names',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Order',
          schema: {
            fields: [
              { name: 'mainPicture', label: 'Main picture', type: 'text' },
              {
                name: 'replaceOldOnes',
                label: 'Replace the old ones',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
