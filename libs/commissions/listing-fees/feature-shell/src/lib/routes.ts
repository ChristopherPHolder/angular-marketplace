import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ListingFeesStore } from '@marketplace/commissions/listing-fees/data-access';
import { INVOICE_VIEWS } from '@marketplace/entities/invoice/ui';

/** What sellers pay to list. */
export const routes = pagesOf(
  {
    domain: 'commissions/listing-fees',
    access: 'permission',
    store: ListingFeesStore,
    views: INVOICE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'listing-fees',
      title: 'Listing fees',
      intro: 'Fee invoices, open and paid.',
    },
    {
      page: 'detail',
      name: 'listing-fee',
      title: 'Listing fee',
      related: { views: LISTING_VIEWS, all: 'listings' },
    },
    {
      page: 'settings',
      name: 'set-a-listing-fee',
      title: 'Set a listing fee',
      intro: 'A small fee keeps the shelves tidy.',
      submit: 'Save the fee',
      done: 'The fee is saved and applies to new listings.',
      steps: [
        {
          name: 'Price',
          schema: {
            fields: [
              {
                name: 'feePerListing',
                label: 'Fee per listing in euro',
                type: 'number',
                min: 0,
                max: 100,
              },
              {
                name: 'freeListingsEach',
                label: 'Free listings each month',
                type: 'number',
                min: 0,
                max: 1000,
              },
            ],
          },
        },
        {
          name: 'Exceptions',
          schema: {
            fields: [
              {
                name: 'waiveNewSellers',
                label: 'Waive for new sellers',
                type: 'yes-no',
              },
              {
                name: 'chargeAgainRenewal',
                label: 'Charge again on renewal',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'fee-revenue',
      title: 'Fee revenue',
      intro: 'What listing fees bring in, month by month.',
    },
    {
      page: 'ask',
      name: 'refund-a-fee',
      title: 'Refund a fee',
      intro: 'Give back a fee that should not have been charged.',
      submit: 'Refund it',
      done: 'The fee is credited on the seller’s next invoice.',
      about: 'listing',
      steps: [
        {
          name: 'Fee',
          schema: {
            fields: [
              {
                name: 'invoiceNumber',
                label: 'Invoice number',
                type: 'text',
                required: true,
              },
              {
                name: 'amountEuro',
                label: 'Amount in euro',
                type: 'number',
                required: true,
                min: 0,
                max: 10000,
              },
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
                  'Listing rejected',
                  'Charged twice',
                  'Technical fault',
                  'Goodwill',
                ]),
              },
            ],
          },
        },
      ],
    },
  ],
);
