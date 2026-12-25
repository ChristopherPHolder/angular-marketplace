import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ConfiguratorStore } from '@marketplace/product/configurator/data-access';
import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';

/** Putting something together from parts. */
export const routes = pagesOf(
  {
    domain: 'product/configurator',
    store: ConfiguratorStore,
    views: LISTING_VIEWS,
    isOnShow: true,
  },
  [
    {
      page: 'ask',
      name: 'build-your-own',
      title: 'Build your own',
      intro: 'Choose the base, the finish and the extras.',
      submit: 'Save my build',
      done: 'Your build is saved. Share it or order it.',
      about: 'listing',
      steps: [
        {
          name: 'Base',
          schema: {
            fields: [
              {
                name: 'model',
                label: 'Model',
                type: 'choice',
                required: true,
                options: toOptions(['Compact', 'Standard', 'Large']),
              },
              {
                name: 'widthCentimetres',
                label: 'Width in centimetres',
                type: 'number',
                required: true,
                min: 40,
                max: 300,
              },
            ],
          },
        },
        {
          name: 'Finish',
          schema: {
            fields: [
              {
                name: 'colour',
                label: 'Colour',
                type: 'choice',
                required: true,
                options: toOptions(['Oak', 'Walnut', 'White', 'Graphite']),
              },
              {
                name: 'surface',
                label: 'Surface',
                type: 'choice',
                options: toOptions(['Matte', 'Glossy', 'Oiled']),
              },
            ],
          },
        },
        {
          name: 'Extras',
          schema: {
            fields: [
              {
                name: 'drawers',
                label: 'Drawers',
                type: 'number',
                min: 0,
                max: 8,
              },
              { name: 'wheels', label: 'With wheels', type: 'yes-no' },
              {
                name: 'anythingElse',
                label: 'Anything else?',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'list',
      name: 'my-builds',
      title: 'My builds',
      intro: 'What you put together so far.',
      signedIn: true,
      asCards: true,
    },
    {
      page: 'detail',
      name: 'shared-build',
      title: 'Shared build',
    },
  ],
);
