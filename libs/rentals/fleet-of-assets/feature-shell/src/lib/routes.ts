import { pagesOf } from '@marketplace/core/kinds/feature';
import { FleetOfAssetsStore } from '@marketplace/rentals/fleet-of-assets/data-access';
import { ASSET_VIEWS } from '@marketplace/entities/asset/ui';

/** The things that can be rented, and how busy they are. */
export const routes = pagesOf(
  {
    domain: 'rentals/fleet-of-assets',
    access: 'signed-in',
    store: FleetOfAssetsStore,
    views: ASSET_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'rentable-assets',
      title: 'Rentable assets',
      intro: 'Every machine, car and room that can be rented.',
    },
    {
      page: 'detail',
      name: 'rentable-asset',
      title: 'Rentable asset',
    },
    {
      page: 'create',
      name: 'add-a-rentable-asset',
      title: 'Add a rentable asset',
      intro: 'Describe something you want to rent out.',
      submit: 'Add it',
      done: 'It can be booked now.',
    },
    {
      page: 'overview',
      name: 'utilisation',
      title: 'Utilisation',
      intro: 'Which assets earn their place, and which only stand around.',
      notes: [
        {
          heading: 'Reading it',
          text: 'An asset out half of the days usually pays for itself. Look twice at those below a quarter.',
        },
      ],
    },
    {
      page: 'settings',
      name: 'set-maintenance-buffers',
      title: 'Set maintenance buffers',
      intro: 'Time kept free between two rentals, to check and clean.',
      submit: 'Save the buffers',
      done: 'The buffers are saved.',
      steps: [
        {
          name: 'Buffers',
          schema: {
            fields: [
              {
                name: 'hoursFreeAfter',
                label: 'Hours free after a return',
                type: 'number',
                min: 0,
                max: 72,
              },
              {
                name: 'fullServiceAfter',
                label: 'Full service after how many rentals',
                type: 'number',
                min: 1,
                max: 200,
              },
              {
                name: 'blockWeekendsService',
                label: 'Block weekends for service',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
