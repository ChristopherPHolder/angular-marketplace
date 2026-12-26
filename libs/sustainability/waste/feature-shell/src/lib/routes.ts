import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { WasteStore } from '@marketplace/sustainability/waste/data-access';
import { METRIC_VIEWS } from '@marketplace/entities/metric/ui';

/** What is thrown away and where it goes. */
export const routes = pagesOf(
  {
    domain: 'sustainability/waste',
    access: 'permission',
    store: WasteStore,
    views: METRIC_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'waste-records',
      title: 'Waste records',
      intro: 'Waste figures by site.',
    },
    {
      page: 'detail',
      name: 'waste-record',
      title: 'Waste record',
    },
    {
      page: 'ask',
      name: 'log-waste',
      title: 'Log waste',
      intro: 'Weigh it before it leaves.',
      submit: 'Log it',
      done: 'The weight is logged.',
      steps: [
        {
          name: 'Load',
          schema: {
            fields: [
              {
                name: 'siteOrigin',
                label: 'Site of origin',
                type: 'text',
                required: true,
              },
              {
                name: 'wasteType',
                label: 'Waste type',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Paper',
                  'Plastic',
                  'Food',
                  'Electronics',
                  'Mixed',
                ]),
              },
              {
                name: 'weightKilograms',
                label: 'Weight in kilograms',
                type: 'number',
                required: true,
                min: 0,
                max: 1000000,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'diversion-rate',
      title: 'Diversion rate',
      intro: 'The share kept out of landfill.',
      notes: [
        {
          heading: 'Sort at source',
          text: 'Mixed bins are seldom sorted later.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'book-a-waste-collection',
      title: 'Book a waste collection',
      intro: 'Have containers emptied or bulky waste fetched.',
      submit: 'Book it',
      done: 'The collector is asked.',
      steps: [
        {
          name: 'Collection',
          schema: {
            fields: [
              {
                name: 'pickupAddress',
                label: 'Pickup address',
                type: 'text',
                required: true,
              },
              {
                name: 'pickupDay',
                label: 'Pickup day',
                type: 'date',
                required: true,
              },
              {
                name: 'containers',
                label: 'Containers',
                type: 'number',
                min: 1,
                max: 100,
              },
            ],
          },
        },
      ],
    },
  ],
);
