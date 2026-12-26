import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CreativesStore } from '@marketplace/advertising/creatives/data-access';

/** What an ad looks like. */
export const routes = pagesOf(
  {
    domain: 'advertising/creatives',
    access: 'permission',
    store: CreativesStore,
  },
  [
    {
      page: 'settings',
      name: 'creative-editor',
      title: 'Creative editor',
      intro: 'One picture, one sentence, one button.',
      submit: 'Save the ad',
      done: 'Saved as a draft.',
      steps: [
        {
          name: 'Words',
          schema: {
            fields: [
              {
                name: 'headline',
                label: 'Headline',
                type: 'text',
                required: true,
              },
              { name: 'text', label: 'Text', type: 'long-text' },
              {
                name: 'button',
                label: 'Button',
                type: 'choice',
                options: toOptions([
                  'Have a look',
                  'Buy now',
                  'Ask the seller',
                ]),
              },
            ],
          },
        },
        {
          name: 'Picture',
          schema: {
            fields: [
              {
                name: 'addressPicture',
                label: 'Address of the picture',
                type: 'link',
                required: true,
              },
              {
                name: 'shows',
                label: 'What it shows',
                type: 'text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
