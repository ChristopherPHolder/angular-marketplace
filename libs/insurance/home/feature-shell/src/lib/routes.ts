import { CLAIM_VIEWS } from '@marketplace/entities/claim/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/insurance/home/data-access';
import { COVER_VIEWS } from '@marketplace/entities/cover/ui';

/** Policies sold, and what they protect. */
export const routes = pagesOf(
  {
    domain: 'insurance/home',
    access: 'permission',
    store: HomeStore,
    views: COVER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'policies-sold',
      title: 'Policies sold',
      intro: 'Covers running, lapsed and cancelled.',
    },
    {
      page: 'detail',
      name: 'cover-record',
      title: 'Cover record',
    },
    {
      page: 'ask',
      name: 'issue-a-cover',
      title: 'Issue a cover',
      intro: 'Cover something sold outside the usual checkout.',
      submit: 'Issue it',
      done: 'The cover starts on the day chosen.',
      steps: [
        {
          name: 'Insured',
          schema: {
            fields: [
              {
                name: 'customerEMail',
                label: 'Customer e-mail',
                type: 'text',
                required: true,
              },
              {
                name: 'orderListingNumber',
                label: 'Order or listing number',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Cover',
          schema: {
            fields: [
              {
                name: 'product',
                label: 'Product',
                type: 'text',
                required: true,
              },
              { name: 'starts', label: 'Starts', type: 'date', required: true },
              {
                name: 'months',
                label: 'Months',
                type: 'number',
                required: true,
                min: 1,
                max: 60,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'insurance-overview',
      title: 'Insurance overview',
      intro: 'Covers sold, premiums earned and claims open.',
      views: CLAIM_VIEWS,
      all: 'claims',
    },
    {
      page: 'ask',
      name: 'cancel-covers-in-bulk',
      title: 'Cancel covers in bulk',
      intro: 'For a recalled product or a partner who left.',
      submit: 'Cancel them',
      done: 'The covers end and refunds are prepared.',
      steps: [
        {
          name: 'Which',
          schema: {
            fields: [
              {
                name: 'coverNumbers',
                label: 'Cover numbers',
                type: 'long-text',
                required: true,
              },
              {
                name: 'endDay',
                label: 'End day',
                type: 'date',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Refund',
          schema: {
            fields: [
              {
                name: 'giveBackUnused',
                label: 'Give back the unused premium',
                type: 'yes-no',
              },
              { name: 'reason', label: 'Reason', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
