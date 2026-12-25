import { pagesOf } from '@marketplace/core/kinds/feature';
import { ReverseAuctionsStore } from '@marketplace/sourcing/reverse-auctions/data-access';
import { AUCTION_SALE_VIEWS } from '@marketplace/entities/auction-sale/ui';

/** Auctions in which suppliers bid the price down. */
export const routes = pagesOf(
  {
    domain: 'sourcing/reverse-auctions',
    access: 'permission',
    store: ReverseAuctionsStore,
    views: AUCTION_SALE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'reverse-auctions',
      title: 'Reverse auctions',
      intro: 'Planned, running and finished bidding rounds.',
    },
    {
      page: 'detail',
      name: 'reverse-auction',
      title: 'Reverse auction',
    },
    {
      page: 'ask',
      name: 'set-up-a-reverse-auction',
      title: 'Set up a reverse auction',
      intro: 'Choose what is bought and how bids must fall.',
      submit: 'Schedule it',
      done: 'Scheduled. Invite the bidders next.',
      steps: [
        {
          name: 'Lot',
          schema: {
            fields: [
              {
                name: 'bought',
                label: 'What is bought',
                type: 'text',
                required: true,
              },
              {
                name: 'startingPrice',
                label: 'Starting price',
                type: 'number',
                required: true,
                min: 1,
                max: 100000000,
              },
              {
                name: 'smallestStepDown',
                label: 'Smallest step down',
                type: 'number',
                required: true,
                min: 1,
                max: 100000,
              },
            ],
          },
        },
        {
          name: 'Time',
          schema: {
            fields: [
              { name: 'day', label: 'Day', type: 'date', required: true },
              {
                name: 'opens',
                label: 'Opens at',
                type: 'time',
                required: true,
              },
              {
                name: 'extendLateBids',
                label: 'Extend on late bids',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'auction-savings',
      title: 'Auction savings',
      intro: 'What the auctions saved against the starting price.',
      notes: [
        {
          heading: 'When to use it',
          text: 'Auctions work best for goods that are easy to specify.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'invite-bidders-to-compete',
      title: 'Invite bidders to compete',
      intro: 'Only qualified suppliers should be on the list.',
      submit: 'Send invitations',
      done: 'Invited. They confirm before they can bid.',
      steps: [
        {
          name: 'Invitees',
          schema: {
            fields: [
              {
                name: 'auctionName',
                label: 'Auction name',
                type: 'text',
                required: true,
              },
              {
                name: 'supplierEMail',
                label: 'Supplier e-mail addresses',
                type: 'long-text',
                required: true,
              },
              {
                name: 'requireAcceptedRules',
                label: 'Require accepted rules',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
