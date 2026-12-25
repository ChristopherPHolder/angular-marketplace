import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { AccountReviewsStore } from '@marketplace/seller-relations/account-reviews/data-access';
import { REPORT_VIEWS } from '@marketplace/entities/report/ui';

/** Regular talks about how a seller is doing. */
export const routes = pagesOf(
  {
    domain: 'seller-relations/account-reviews',
    access: 'permission',
    store: AccountReviewsStore,
    views: REPORT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'business-reviews',
      title: 'Business reviews',
      intro: 'Reviews prepared, held and due.',
    },
    {
      page: 'detail',
      name: 'business-review',
      title: 'Business review',
    },
    {
      page: 'ask',
      name: 'plan-a-business-review',
      title: 'Plan a business review',
      intro: 'Pick a date and what to talk about.',
      submit: 'Plan it',
      done: 'The review is planned and the seller is invited.',
      steps: [
        {
          name: 'Meeting',
          schema: {
            fields: [
              {
                name: 'sellerNumber',
                label: 'Seller number',
                type: 'text',
                required: true,
              },
              { name: 'date', label: 'Date', type: 'date', required: true },
              { name: 'time', label: 'Time', type: 'time' },
            ],
          },
        },
        {
          name: 'Agenda',
          schema: {
            fields: [
              {
                name: 'topics',
                label: 'Topics',
                type: 'choices',
                required: true,
                options: toOptions([
                  'Sales',
                  'Delivery times',
                  'Returns',
                  'Assortment',
                  'Advertising',
                ]),
              },
              {
                name: 'anythingPrepare',
                label: 'Anything to prepare',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'review-coverage',
      title: 'Review coverage',
      intro: 'Which important sellers had a review lately.',
    },
    {
      page: 'ask',
      name: 'agree-actions',
      title: 'Agree actions',
      intro: 'A review counts for what happens afterwards.',
      submit: 'Keep the actions',
      done: 'Both sides get the list with dates.',
      steps: [
        {
          name: 'Actions',
          schema: {
            fields: [
              {
                name: 'sellerNumber',
                label: 'Seller number',
                type: 'text',
                required: true,
              },
              {
                name: 'seller',
                label: 'What the seller does',
                type: 'long-text',
                required: true,
              },
              { name: 'we', label: 'What we do', type: 'long-text' },
            ],
          },
        },
        {
          name: 'Check',
          schema: {
            fields: [
              {
                name: 'checkAgain',
                label: 'Check again on',
                type: 'date',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
