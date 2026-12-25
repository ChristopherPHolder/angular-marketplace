import { pagesOf } from '@marketplace/core/kinds/feature';
import { ExpansionStore } from '@marketplace/seller-relations/expansion/data-access';
import { MARKET_VIEWS } from '@marketplace/entities/market/ui';

/** Taking good sellers to more markets. */
export const routes = pagesOf(
  {
    domain: 'seller-relations/expansion',
    access: 'permission',
    store: ExpansionStore,
    views: MARKET_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'cross-market-invitations',
      title: 'Cross-market invitations',
      intro: 'Markets sellers can be invited into.',
    },
    {
      page: 'detail',
      name: 'expansion-case',
      title: 'Expansion case',
    },
    {
      page: 'ask',
      name: 'invite-a-seller-to-a-market',
      title: 'Invite a seller to a market',
      intro: 'Show a seller where else their goods would sell.',
      submit: 'Send the invitation',
      done: 'The seller is invited and can accept with one click.',
      steps: [
        {
          name: 'Invitation',
          schema: {
            fields: [
              {
                name: 'sellerNumber',
                label: 'Seller number',
                type: 'text',
                required: true,
              },
              { name: 'market', label: 'Market', type: 'text', required: true },
            ],
          },
        },
        {
          name: 'Offer',
          schema: {
            fields: [
              {
                name: 'monthsWithoutCommission',
                label: 'Months without commission',
                type: 'number',
                min: 0,
                max: 12,
              },
              {
                name: 'personalNote',
                label: 'Personal note',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'expansion-results',
      title: 'Expansion results',
      intro: 'How sellers do in their second market.',
    },
    {
      page: 'ask',
      name: 'copy-listings-to-a-market',
      title: 'Copy listings to a market',
      intro: 'Save a seller from typing everything twice.',
      submit: 'Copy the listings',
      done: 'The copies are drafted for the seller to check.',
      steps: [
        {
          name: 'Copy',
          schema: {
            fields: [
              {
                name: 'sellerNumber',
                label: 'Seller number',
                type: 'text',
                required: true,
              },
              {
                name: 'fromMarket',
                label: 'From market',
                type: 'text',
                required: true,
              },
              {
                name: 'market',
                label: 'To market',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Adjust',
          schema: {
            fields: [
              {
                name: 'translateTexts',
                label: 'Translate the texts',
                type: 'yes-no',
              },
              {
                name: 'changePricesBy',
                label: 'Change prices by percent',
                type: 'number',
                min: -50,
                max: 100,
              },
            ],
          },
        },
      ],
    },
  ],
);
