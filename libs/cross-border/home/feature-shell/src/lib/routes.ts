import { SHIPMENT_VIEWS } from '@marketplace/entities/shipment/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/cross-border/home/data-access';
import { MARKET_VIEWS } from '@marketplace/entities/market/ui';

/** The countries we sell into, and how each is doing. */
export const routes = pagesOf(
  {
    domain: 'cross-border/home',
    access: 'permission',
    store: HomeStore,
    views: MARKET_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'destination-countries',
      title: 'Destination countries',
      intro: 'Where we sell, and where we are about to.',
    },
    {
      page: 'detail',
      name: 'country-file',
      title: 'Country file',
    },
    {
      page: 'ask',
      name: 'open-a-destination',
      title: 'Open a destination',
      intro: 'Say which country next, and why.',
      submit: 'Request the opening',
      done: 'The team checks duties, rules and carriers.',
      steps: [
        {
          name: 'Country',
          schema: {
            fields: [
              {
                name: 'country',
                label: 'Country',
                type: 'text',
                required: true,
              },
              { name: 'wantedOpening', label: 'Wanted opening', type: 'date' },
            ],
          },
        },
        {
          name: 'Case',
          schema: {
            fields: [
              {
                name: 'whyThisCountry',
                label: 'Why this country',
                type: 'long-text',
                required: true,
              },
              {
                name: 'expectedOrdersPer',
                label: 'Expected orders per month',
                type: 'number',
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
      name: 'cross-border-overview',
      title: 'Cross-border overview',
      intro: 'Sales abroad, delays and parcels held at borders.',
      views: SHIPMENT_VIEWS,
      all: 'shipments',
    },
    {
      page: 'ask',
      name: 'pause-a-destination',
      title: 'Pause a destination',
      intro: 'When a border closes or a rule changes overnight.',
      submit: 'Pause it',
      done: 'No new orders are taken for that country.',
      steps: [
        {
          name: 'Pause',
          schema: {
            fields: [
              {
                name: 'country',
                label: 'Country',
                type: 'text',
                required: true,
              },
              { name: 'from', label: 'From', type: 'date', required: true },
              {
                name: 'reason',
                label: 'Reason',
                type: 'choice',
                required: true,
                options: toOptions([
                  'New rules',
                  'Carrier stopped',
                  'Payment trouble',
                  'High returns',
                ]),
              },
            ],
          },
        },
      ],
    },
  ],
);
