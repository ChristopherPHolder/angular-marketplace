import { ADDRESS_VIEWS } from '@marketplace/entities/address/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PickupNetworkStore } from '@marketplace/fulfilment/pickup-network/data-access';
import { STORE_VIEWS } from '@marketplace/entities/store/ui';

/** Places where buyers collect parcels. */
export const routes = pagesOf(
  {
    domain: 'fulfilment/pickup-network',
    access: 'permission',
    store: PickupNetworkStore,
    views: STORE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'pickup-points',
      title: 'Pickup points',
      intro: 'Where parcels wait to be collected.',
      views: ADDRESS_VIEWS,
      all: 'addresses',
    },
    {
      page: 'detail',
      name: 'pickup-point',
      title: 'Pickup point',
    },
    {
      page: 'ask',
      name: 'register-a-pickup-point',
      title: 'Register a pickup point',
      intro: 'Turn a shop counter into a collection point.',
      submit: 'Register it',
      done: 'We visit before the first parcel.',
      steps: [
        {
          name: 'Place',
          schema: {
            fields: [
              {
                name: 'nameBusiness',
                label: 'Name of the business',
                type: 'text',
                required: true,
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
            ],
          },
        },
        {
          name: 'Space',
          schema: {
            fields: [
              {
                name: 'parcelsCanHold',
                label: 'Parcels it can hold',
                type: 'number',
                required: true,
                min: 5,
                max: 1000,
              },
              { name: 'openSundays', label: 'Open on Sundays', type: 'yes-no' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'pickup-usage',
      title: 'Pickup usage',
      intro: 'Which points are busy and which stand empty.',
      views: ADDRESS_VIEWS,
      all: 'addresses',
    },
    {
      page: 'ask',
      name: 'change-pickup-hours',
      title: 'Change pickup hours',
      intro: 'Holidays and new habits.',
      submit: 'Change them',
      done: 'Buyers see the new hours.',
      steps: [
        {
          name: 'Point',
          schema: {
            fields: [
              {
                name: 'pointName',
                label: 'Point name',
                type: 'text',
                required: true,
              },
              {
                name: 'fromDay',
                label: 'From day',
                type: 'date',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Hours',
          schema: {
            fields: [
              { name: 'weekdays', label: 'Weekdays', type: 'text' },
              { name: 'saturday', label: 'Saturday', type: 'text' },
              { name: 'sunday', label: 'Sunday', type: 'text' },
            ],
          },
        },
      ],
    },
  ],
);
