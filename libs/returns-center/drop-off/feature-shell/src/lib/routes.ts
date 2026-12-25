import { ADDRESS_VIEWS } from '@marketplace/entities/address/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { DropOffStore } from '@marketplace/returns-center/drop-off/data-access';
import { STORE_VIEWS } from '@marketplace/entities/store/ui';

/** Places where buyers hand returns in. */
export const routes = pagesOf(
  {
    domain: 'returns-center/drop-off',
    access: 'permission',
    store: DropOffStore,
    views: STORE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'drop-off-locations',
      title: 'Drop-off locations',
      intro: 'Where a parcel can be given in.',
      views: ADDRESS_VIEWS,
      all: 'addresses',
    },
    {
      page: 'detail',
      name: 'drop-off-location',
      title: 'Drop-off location',
    },
    {
      page: 'ask',
      name: 'add-a-drop-off-location',
      title: 'Add a drop-off location',
      intro: 'More places make returning painless.',
      submit: 'Add it',
      done: 'It appears on the map after a check.',
      steps: [
        {
          name: 'Where',
          schema: {
            fields: [
              {
                name: 'businessName',
                label: 'Business name',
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
          name: 'Service',
          schema: {
            fields: [
              {
                name: 'acceptsParcelsWithout',
                label: 'Accepts parcels without a box',
                type: 'yes-no',
              },
              { name: 'printsLabels', label: 'Prints labels', type: 'yes-no' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'drop-off-volume',
      title: 'Drop-off volume',
      intro: 'Parcels taken in by place and week.',
      views: ADDRESS_VIEWS,
      all: 'addresses',
    },
    {
      page: 'ask',
      name: 'schedule-a-collection',
      title: 'Schedule a collection',
      intro: 'Empty a full counter before it overflows.',
      submit: 'Book the collection',
      done: 'The carrier has the booking.',
      steps: [
        {
          name: 'Collection',
          schema: {
            fields: [
              {
                name: 'locationName',
                label: 'Location name',
                type: 'text',
                required: true,
              },
              { name: 'day', label: 'Day', type: 'date', required: true },
            ],
          },
        },
        {
          name: 'Load',
          schema: {
            fields: [
              {
                name: 'parcelsWaiting',
                label: 'Parcels waiting',
                type: 'number',
                required: true,
                min: 1,
                max: 1000,
              },
              {
                name: 'timeWindow',
                label: 'Time window',
                type: 'choice',
                options: toOptions(['Morning', 'Afternoon', 'Evening']),
              },
            ],
          },
        },
      ],
    },
  ],
);
