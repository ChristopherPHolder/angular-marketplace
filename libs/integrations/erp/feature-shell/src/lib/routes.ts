import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ErpStore } from '@marketplace/integrations/erp/data-access';
import { SOURCE_CONNECTION_VIEWS } from '@marketplace/entities/source-connection/ui';

/** Sending orders to the books. */
export const routes = pagesOf(
  {
    domain: 'integrations/erp',
    access: 'permission',
    store: ErpStore,
    views: SOURCE_CONNECTION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'ledger-sync-records',
      title: 'Ledger sync records',
      intro: 'The accounting connections and their state.',
    },
    {
      page: 'detail',
      name: 'ledger-sync-record',
      title: 'Ledger sync record',
    },
    {
      page: 'settings',
      name: 'configure-order-posting',
      title: 'Configure order posting',
      intro: 'Say when an order reaches the ledger.',
      submit: 'Save the posting',
      done: 'Orders are posted this way from now on.',
      steps: [
        {
          name: 'Timing',
          schema: {
            fields: [
              {
                name: 'postWhen',
                label: 'Post when',
                type: 'choice',
                options: toOptions(['Paid', 'Shipped', 'Delivered']),
              },
              {
                name: 'collectIntoOne',
                label: 'Collect into one daily entry',
                type: 'yes-no',
              },
            ],
          },
        },
        {
          name: 'Details',
          schema: {
            fields: [
              {
                name: 'prefixDocumentNumbers',
                label: 'Prefix for document numbers',
                type: 'text',
              },
              {
                name: 'includeDeliveryCosts',
                label: 'Include delivery costs',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'posting-status',
      title: 'Posting status',
      intro: 'What is posted, what waits and what doesn’t add up.',
    },
    {
      page: 'ask',
      name: 'map-accounts-for-posting',
      title: 'Map accounts for posting',
      intro: 'Revenue, tax and fees each need their account.',
      submit: 'Save the accounts',
      done: 'The accounts are used for new postings.',
      about: 'order',
      steps: [
        {
          name: 'Accounts',
          schema: {
            fields: [
              {
                name: 'revenueAccount',
                label: 'Revenue account',
                type: 'text',
                required: true,
              },
              {
                name: 'taxAccount',
                label: 'Tax account',
                type: 'text',
                required: true,
              },
              {
                name: 'feeAccount',
                label: 'Fee account',
                type: 'text',
                required: true,
              },
              {
                name: 'clearingAccount',
                label: 'Clearing account',
                type: 'text',
              },
            ],
          },
        },
      ],
    },
  ],
);
