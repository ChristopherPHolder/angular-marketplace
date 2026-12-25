import { PAYOUT_VIEWS } from '@marketplace/entities/payout/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { RebatesStore } from '@marketplace/contract-pricing/rebates/data-access';
import { CONTRACT_VIEWS } from '@marketplace/entities/contract/ui';

/** Money paid back when targets are reached. */
export const routes = pagesOf(
  {
    domain: 'contract-pricing/rebates',
    access: 'permission',
    store: RebatesStore,
    views: CONTRACT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'rebate-programs',
      title: 'Rebate programs',
      intro: 'Programs running, with their targets and payouts.',
    },
    {
      page: 'detail',
      name: 'rebate-program',
      title: 'Rebate program',
    },
    {
      page: 'ask',
      name: 'set-up-a-rebate',
      title: 'Set up a rebate',
      intro: 'Reward a yearly volume with money back.',
      submit: 'Set it up',
      done: 'The program is ready. Sales count from the start date.',
      steps: [
        {
          name: 'Program',
          schema: {
            fields: [
              {
                name: 'customer',
                label: 'Customer',
                type: 'text',
                required: true,
              },
              {
                name: 'targetAmount',
                label: 'Target amount',
                type: 'number',
                required: true,
                min: 1000,
                max: 100000000,
              },
              {
                name: 'ratePercent',
                label: 'Rate in percent',
                type: 'number',
                required: true,
                min: 0,
                max: 30,
              },
              { name: 'from', label: 'From', type: 'date', required: true },
              { name: 'to', label: 'To', type: 'date', required: true },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'rebate-accruals',
      title: 'Rebate accruals',
      intro: 'What has been set aside and not yet paid.',
      views: PAYOUT_VIEWS,
      all: 'payouts',
      notes: [
        {
          heading: 'Set aside monthly',
          text: 'Booking it as you go avoids a surprise at year end.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'settle-a-rebate',
      title: 'Settle a rebate',
      intro: 'Close a period and pay what was earned.',
      submit: 'Settle it',
      done: 'Settled. The payout is scheduled.',
      steps: [
        {
          name: 'Settlement',
          schema: {
            fields: [
              {
                name: 'programName',
                label: 'Program name',
                type: 'text',
                required: true,
              },
              {
                name: 'periodEnd',
                label: 'Period end',
                type: 'date',
                required: true,
              },
              {
                name: 'amount',
                label: 'Amount',
                type: 'number',
                required: true,
                min: 0,
                max: 10000000,
              },
              {
                name: 'payBy',
                label: 'Pay by',
                type: 'choice',
                options: toOptions(['Credit note', 'Bank transfer']),
              },
            ],
          },
        },
      ],
    },
  ],
);
