import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PhotoSearchStore } from '@marketplace/search/photo-search/data-access';

/** Searching with a picture. */
export const routes = pagesOf(
  { domain: 'search/photo-search', store: PhotoSearchStore, isOnShow: true },
  [
    {
      page: 'ask',
      name: 'search-by-photo',
      title: 'Search by photo',
      intro:
        'Take a photo of what you like. We look for the same shape and colour.',
      submit: 'Find something like this',
      done: 'These look most like your photo.',
      about: 'listing',
      steps: [
        {
          name: 'Your photo',
          schema: {
            fields: [
              {
                name: 'linkPhoto',
                label: 'Link to the photo',
                type: 'link',
                required: true,
              },
              { name: 'shows', label: 'What it shows', type: 'text' },
              {
                name: 'mattersMost',
                label: 'What matters most',
                type: 'choice',
                options: toOptions([
                  'Shape',
                  'Colour',
                  'Material',
                  'All of it',
                ]),
              },
            ],
          },
        },
      ],
    },
  ],
);
