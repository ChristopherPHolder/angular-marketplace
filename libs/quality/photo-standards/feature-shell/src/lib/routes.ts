import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PhotoStandardsStore } from '@marketplace/quality/photo-standards/data-access';
import { MEDIA_ASSET_VIEWS } from '@marketplace/entities/media-asset/ui';

/** Pictures that show goods truthfully. */
export const routes = pagesOf(
  {
    domain: 'quality/photo-standards',
    access: 'permission',
    store: PhotoStandardsStore,
    views: MEDIA_ASSET_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'photo-reviews',
      title: 'Photo reviews',
      intro: 'Pictures to check.',
    },
    {
      page: 'detail',
      name: 'photo-review',
      title: 'Photo review',
    },
    {
      page: 'settings',
      name: 'set-photo-guidelines',
      title: 'Set photo guidelines',
      intro: 'What a good product picture looks like here.',
      submit: 'Save the guidelines',
      done: 'The guidelines are saved.',
      steps: [
        {
          name: 'Guidelines',
          schema: {
            fields: [
              {
                name: 'smallestWidthPixels',
                label: 'Smallest width in pixels',
                type: 'number',
                min: 300,
                max: 8000,
              },
              {
                name: 'plainBackgroundRequired',
                label: 'Plain background required',
                type: 'yes-no',
              },
              {
                name: 'picturesPerListing',
                label: 'Pictures per listing',
                type: 'number',
                min: 1,
                max: 20,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'photo-compliance',
      title: 'Photo compliance',
      intro: 'How many pictures meet the rules.',
      notes: [
        {
          heading: 'Show the flaw',
          text: 'A scratch in the picture saves a return later.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'ask-for-new-photos',
      title: 'Ask for new photos',
      intro: 'Ask a seller to take better pictures.',
      submit: 'Send the request',
      done: 'The seller is asked.',
      steps: [
        {
          name: 'Request',
          schema: {
            fields: [
              {
                name: 'listingPictureName',
                label: 'Listing or picture name',
                type: 'text',
                required: true,
              },
              {
                name: 'improve',
                label: 'What to improve',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Sharper',
                  'Better light',
                  'More sides',
                  'Show the damage',
                ]),
              },
            ],
          },
        },
      ],
    },
  ],
);
