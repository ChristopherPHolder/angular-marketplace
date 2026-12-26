import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CompetitorWatchStore } from '@marketplace/contract-pricing/competitor-watch/data-access';
import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';

/** What others charge for similar things. */
export const routes = pagesOf(
  {
    domain: 'contract-pricing/competitor-watch',
    access: 'permission',
    store: CompetitorWatchStore,
    views: LISTING_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'tracked-competitor-prices',
      title: 'Tracked competitor prices',
      intro: 'Offers elsewhere that you watch.',
    },
    {
      page: 'detail',
      name: 'competitor-offer',
      title: 'Competitor offer',
    },
    {
      page: 'ask',
      name: 'track-a-competitor-price',
      title: 'Track a competitor price',
      intro: 'Point us at an offer you want to watch.',
      submit: 'Start tracking',
      done: 'Tracking. The first check is today.',
      about: 'listing',
      steps: [
        {
          name: 'Offer',
          schema: {
            fields: [
              {
                name: 'productNumber',
                label: 'Your product number',
                type: 'text',
                required: true,
              },
              {
                name: 'linkTheirOffer',
                label: 'Link to their offer',
                type: 'link',
                required: true,
              },
              {
                name: 'shopName',
                label: 'Shop name',
                type: 'text',
                required: true,
              },
              {
                name: 'check',
                label: 'Check',
                type: 'choice',
                options: toOptions(['Daily', 'Weekly']),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'price-position',
      title: 'Price position',
      intro: 'Where you are cheaper and where you are not.',
      notes: [
        {
          heading: 'Compare like with like',
          text: 'Delivery and warranty change what a price is worth.',
        },
      ],
    },
    {
      page: 'settings',
      name: 'set-a-matching-rule',
      title: 'Set a matching rule',
      intro: 'Say how to answer a cheaper offer.',
      submit: 'Save the rule',
      done: 'Saved. We suggest changes when it applies.',
      steps: [
        {
          name: 'Rule',
          schema: {
            fields: [
              {
                name: 'stayWithinPercent',
                label: 'Stay within percent of the lowest',
                type: 'number',
                min: 0,
                max: 20,
              },
              {
                name: 'neverGoBelow',
                label: 'Never go below the floor',
                type: 'yes-no',
              },
              {
                name: 'act',
                label: 'Act',
                type: 'choice',
                options: toOptions(['Suggest only', 'Change automatically']),
              },
            ],
          },
        },
      ],
    },
  ],
);
