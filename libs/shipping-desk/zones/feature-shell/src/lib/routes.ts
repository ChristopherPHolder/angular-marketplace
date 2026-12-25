import { RATE_CARD_VIEWS } from '@marketplace/entities/rate-card/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ZonesStore } from '@marketplace/shipping-desk/zones/data-access';
import { DELIVERY_AREA_VIEWS } from '@marketplace/entities/delivery-area/ui';

/** Areas with their own prices and days. */
export const routes = pagesOf(
  {
    domain: 'shipping-desk/zones',
    access: 'permission',
    store: ZonesStore,
    views: DELIVERY_AREA_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'shipping-zones',
      title: 'Shipping zones',
      intro: 'Areas, fees and delivery days.',
      views: RATE_CARD_VIEWS,
      all: 'rateCards',
    },
    {
      page: 'detail',
      name: 'shipping-zone',
      title: 'Shipping zone',
    },
    {
      page: 'create',
      name: 'define-a-zone',
      title: 'Define a zone',
      intro: 'Group postal codes that share a price.',
      submit: 'Define it',
      done: 'The zone is active.',
    },
    {
      page: 'overview',
      name: 'zone-coverage',
      title: 'Zone coverage',
      intro: 'Where we deliver, and the gaps.',
      views: RATE_CARD_VIEWS,
      all: 'rateCards',
    },
    {
      page: 'ask',
      name: 'exclude-an-address',
      title: 'Exclude an address',
      intro: 'For an island without a ferry or a road closed for months.',
      submit: 'Exclude it',
      done: 'Checkout stops offering delivery there.',
      steps: [
        {
          name: 'Address',
          schema: {
            fields: [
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
          name: 'Term',
          schema: {
            fields: [
              {
                name: 'why',
                label: 'Why',
                type: 'choice',
                required: true,
                options: toOptions([
                  'No access',
                  'Repeated losses',
                  'Carrier refuses',
                ]),
              },
              { name: 'until', label: 'Until', type: 'date' },
            ],
          },
        },
      ],
    },
  ],
);
