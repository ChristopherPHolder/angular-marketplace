import { TASK_VIEWS } from '@marketplace/entities/task/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PriceChangesStore } from '@marketplace/contract-pricing/price-changes/data-access';
import { PRICE_LIST_VIEWS } from '@marketplace/entities/price-list/ui';

/** Price changes planned, approved and applied. */
export const routes = pagesOf(
  {
    domain: 'contract-pricing/price-changes',
    access: 'permission',
    store: PriceChangesStore,
    views: PRICE_LIST_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'planned-price-changes',
      title: 'Planned price changes',
      intro: 'Changes waiting for their day.',
      views: TASK_VIEWS,
      all: 'tasks',
    },
    {
      page: 'detail',
      name: 'price-change',
      title: 'Price change',
    },
    {
      page: 'ask',
      name: 'schedule-a-price-change',
      title: 'Schedule a price change',
      intro: 'Raise or lower prices on a chosen day.',
      submit: 'Schedule it',
      done: 'Scheduled. Approval comes first.',
      steps: [
        {
          name: 'Change',
          schema: {
            fields: [
              {
                name: 'priceList',
                label: 'Price list',
                type: 'text',
                required: true,
              },
              {
                name: 'changePercent',
                label: 'Change in percent',
                type: 'number',
                required: true,
                min: -50,
                max: 100,
              },
              {
                name: 'effective',
                label: 'Effective on',
                type: 'date',
                required: true,
              },
              {
                name: 'tellCustomers',
                label: 'Tell customers',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'change-impact',
      title: 'Change impact',
      intro: 'What a planned change does to revenue and accounts.',
      notes: [
        {
          heading: 'Notice',
          text: 'Many contracts require a month of notice before a rise.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'approve-a-price-change',
      title: 'Approve a price change',
      intro: 'Check the numbers before they reach customers.',
      submit: 'Record the decision',
      done: 'Your decision is recorded.',
      steps: [
        {
          name: 'Decision',
          schema: {
            fields: [
              {
                name: 'changeReference',
                label: 'Change reference',
                type: 'text',
                required: true,
              },
              {
                name: 'decision',
                label: 'Decision',
                type: 'choice',
                required: true,
                options: toOptions(['Approve', 'Send back']),
              },
              { name: 'comment', label: 'Comment', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
