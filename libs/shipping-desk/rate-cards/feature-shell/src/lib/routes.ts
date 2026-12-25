import { CARRIER_VIEWS } from '@marketplace/entities/carrier/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { RateCardsStore } from '@marketplace/shipping-desk/rate-cards/data-access';
import { RATE_CARD_VIEWS } from '@marketplace/entities/rate-card/ui';

/** What each carrier charges. */
export const routes = pagesOf(
  {
    domain: 'shipping-desk/rate-cards',
    access: 'permission',
    store: RateCardsStore,
    views: RATE_CARD_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'rate-cards',
      title: 'Rate cards',
      intro: 'Price lists, current and coming.',
      views: CARRIER_VIEWS,
      all: 'carriers',
    },
    {
      page: 'detail',
      name: 'rate-card',
      title: 'Rate card',
    },
    {
      page: 'ask',
      name: 'upload-a-rate-card',
      title: 'Upload a rate card',
      intro: 'Bring in a new price list without typing it.',
      submit: 'Upload',
      done: 'We read the prices and show them for checking.',
      steps: [
        {
          name: 'Card',
          schema: {
            fields: [
              {
                name: 'carrierName',
                label: 'Carrier name',
                type: 'text',
                required: true,
              },
              {
                name: 'linkFile',
                label: 'Link to the file',
                type: 'link',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Validity',
          schema: {
            fields: [
              {
                name: 'validFrom',
                label: 'Valid from',
                type: 'date',
                required: true,
              },
              { name: 'validUntil', label: 'Valid until', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'rate-comparison',
      title: 'Rate comparison',
      intro: 'The same parcel priced across carriers.',
      views: CARRIER_VIEWS,
      all: 'carriers',
    },
    {
      page: 'ask',
      name: 'simulate-new-rates',
      title: 'Simulate new rates',
      intro: 'Know the bill before you sign.',
      submit: 'Simulate',
      done: 'This is what last month would have cost.',
      steps: [
        {
          name: 'Test',
          schema: {
            fields: [
              {
                name: 'rateCardName',
                label: 'Rate card name',
                type: 'text',
                required: true,
              },
              {
                name: 'monthParcels',
                label: 'Month of parcels',
                type: 'date',
                required: true,
              },
              {
                name: 'includeSurcharges',
                label: 'Include surcharges',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
