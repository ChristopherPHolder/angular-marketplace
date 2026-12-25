import { COLLECTION_VIEWS } from '@marketplace/entities/collection/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { VisualStore } from '@marketplace/merchandising/visual/data-access';
import { MEDIA_ASSET_VIEWS } from '@marketplace/entities/media-asset/ui';

/** Pictures that sell, and the looks built from them. */
export const routes = pagesOf(
  {
    domain: 'merchandising/visual',
    access: 'permission',
    store: VisualStore,
    views: MEDIA_ASSET_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'lookbooks',
      title: 'Lookbooks',
      intro: 'Sets of pictures that tell one story.',
      views: COLLECTION_VIEWS,
      all: 'collections',
    },
    {
      page: 'detail',
      name: 'lookbook',
      title: 'Lookbook',
      views: COLLECTION_VIEWS,
      one: 'collection',
      all: 'collections',
    },
    {
      page: 'ask',
      name: 'compose-a-lookbook',
      title: 'Compose a lookbook',
      intro: 'Choose pictures and give them a thread.',
      submit: 'Put it together',
      done: 'Your lookbook is a draft now.',
      steps: [
        {
          name: 'Lookbook',
          schema: {
            fields: [
              {
                name: 'titleLookbook',
                label: 'Title of the lookbook',
                type: 'text',
                required: true,
              },
              {
                name: 'mood',
                label: 'Mood',
                type: 'choice',
                required: true,
                options: toOptions(['Calm', 'Bold', 'Outdoor', 'Festive']),
              },
            ],
          },
        },
        {
          name: 'Pictures',
          schema: {
            fields: [
              {
                name: 'pictureNumbers',
                label: 'Picture numbers',
                type: 'long-text',
                required: true,
              },
              { name: 'openingLine', label: 'Opening line', type: 'long-text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'image-engagement',
      title: 'Image engagement',
      intro: 'Which pictures people open, zoom and buy from.',
    },
    {
      page: 'ask',
      name: 'tag-shoppable-spots',
      title: 'Tag shoppable spots',
      intro: 'Mark a thing in a picture, and link it to its listing.',
      submit: 'Save the spot',
      done: 'The spot is on the picture.',
      steps: [
        {
          name: 'Spot',
          schema: {
            fields: [
              {
                name: 'pictureNumber',
                label: 'Picture number',
                type: 'text',
                required: true,
              },
              {
                name: 'listingNumber',
                label: 'Listing number',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Place',
          schema: {
            fields: [
              {
                name: 'fromLeftPercent',
                label: 'From the left in percent',
                type: 'number',
                required: true,
                min: 0,
                max: 100,
              },
              {
                name: 'fromTopPercent',
                label: 'From the top in percent',
                type: 'number',
                required: true,
                min: 0,
                max: 100,
              },
            ],
          },
        },
      ],
    },
  ],
);
