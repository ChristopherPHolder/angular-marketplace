import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { WidgetsForWebsitesStore } from '@marketplace/developers/widgets-for-websites/data-access';

/** Showing what you sell on your own website. */
export const routes = pagesOf(
  {
    domain: 'developers/widgets-for-websites',
    access: 'signed-in',
    store: WidgetsForWebsitesStore,
  },
  [
    {
      page: 'own-list',
      name: 'website-widgets',
      title: 'Website widgets',
      intro: 'Small windows into the market that you put on your own pages.',
      columns: [
        { name: 'name', label: 'Name', type: 'text' },
        { name: 'shows', label: 'Shows', type: 'text' },
        { name: 'width', label: 'Width', type: 'text' },
        { name: 'live', label: 'Live', type: 'yes' },
      ],
    },
    {
      page: 'ask',
      name: 'website-widget-builder',
      title: 'Website widget builder',
      intro: 'Choose what it shows and how it looks.',
      submit: 'Make the code',
      done: 'Here is the code. Paste it where the widget should show.',
      about: 'listing',
      steps: [
        {
          name: 'What',
          schema: {
            fields: [
              {
                name: 'shouldShow',
                label: 'What should it show?',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Newest listings',
                  'One listing',
                  'My rating',
                ]),
              },
              {
                name: 'many',
                label: 'How many',
                type: 'number',
                min: 1,
                max: 12,
              },
            ],
          },
        },
        {
          name: 'Look',
          schema: {
            fields: [
              {
                name: 'widthPixels',
                label: 'Width in pixels',
                type: 'number',
                min: 200,
                max: 1200,
              },
              {
                name: 'colours',
                label: 'Colours',
                type: 'choice',
                options: toOptions(['Like your website', 'Light', 'Dark']),
              },
              {
                name: 'addressWebsite',
                label: 'Address of your website',
                type: 'link',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
