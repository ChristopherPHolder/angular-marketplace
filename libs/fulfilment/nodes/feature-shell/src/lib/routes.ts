import { STOCK_ITEM_VIEWS } from '@marketplace/entities/stock-item/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { NodesStore } from '@marketplace/fulfilment/nodes/data-access';
import { STORE_VIEWS } from '@marketplace/entities/store/ui';

/** Warehouses and shops that send parcels. */
export const routes = pagesOf(
  {
    domain: 'fulfilment/nodes',
    access: 'permission',
    store: NodesStore,
    views: STORE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'fulfilment-locations',
      title: 'Fulfilment locations',
      intro: 'Every place that can ship, and whether it is open.',
    },
    {
      page: 'detail',
      name: 'fulfilment-location',
      title: 'Fulfilment location',
    },
    {
      page: 'ask',
      name: 'add-a-location',
      title: 'Add a location',
      intro: 'Bring a warehouse or shop into the network.',
      submit: 'Add the location',
      done: 'The location is planned. Open it when stock arrives.',
      steps: [
        {
          name: 'Place',
          schema: {
            fields: [
              {
                name: 'name',
                label: 'Name',
                type: 'text',
                required: true,
                autocomplete: 'name',
              },
              {
                name: 'streetNumber',
                label: 'Street and number',
                type: 'text',
                required: true,
                autocomplete: 'street-address',
              },
              {
                name: 'postalCode',
                label: 'Postal code',
                type: 'text',
                required: true,
                autocomplete: 'postal-code',
              },
              {
                name: 'city',
                label: 'City',
                type: 'text',
                required: true,
                autocomplete: 'address-level2',
              },
              {
                name: 'country',
                label: 'Country',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Running',
          schema: {
            fields: [
              { name: 'whoManages', label: 'Who manages it', type: 'text' },
              {
                name: 'dailyCapacityParcels',
                label: 'Daily capacity in parcels',
                type: 'number',
                min: 1,
                max: 100000,
              },
              { name: 'openingDate', label: 'Opening date', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'location-capacity',
      title: 'Location capacity',
      intro: 'How full each place is today and this week.',
      views: STOCK_ITEM_VIEWS,
      all: 'stockItems',
    },
    {
      page: 'ask',
      name: 'pause-a-location',
      title: 'Pause a location',
      intro: 'For a stocktake, a broken door or a storm.',
      submit: 'Pause it',
      done: 'No new orders go there until it resumes.',
      steps: [
        {
          name: 'Pause',
          schema: {
            fields: [
              {
                name: 'locationName',
                label: 'Location name',
                type: 'text',
                required: true,
              },
              { name: 'from', label: 'From', type: 'date', required: true },
              { name: 'until', label: 'Until', type: 'date' },
            ],
          },
        },
        {
          name: 'Why',
          schema: {
            fields: [
              {
                name: 'reason',
                label: 'Reason',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Stocktake',
                  'Staff shortage',
                  'Building work',
                  'Weather',
                ]),
              },
            ],
          },
        },
      ],
    },
  ],
);
