import { toOptions } from '@marketplace/core/forms/util';
import { GOAL_VIEWS } from '@marketplace/entities/goal/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { IncentivesStore } from '@marketplace/quoting/incentives/data-access';
import { PAYOUT_VIEWS } from '@marketplace/entities/payout/ui';

/** What sellers earn for results. */
export const routes = pagesOf(
  {
    domain: 'quoting/incentives',
    access: 'permission',
    store: IncentivesStore,
    views: PAYOUT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'sales-incentives',
      title: 'Sales incentives',
      intro: 'Money earned and paid under incentive plans.',
    },
    {
      page: 'detail',
      name: 'incentive-plan',
      title: 'Incentive plan',
    },
    {
      page: 'ask',
      name: 'create-an-incentive-plan',
      title: 'Create an incentive plan',
      intro: 'Say which results are rewarded.',
      submit: 'Create the plan',
      done: 'The plan is ready. Announce it next.',
      steps: [
        {
          name: 'Plan',
          schema: {
            fields: [
              {
                name: 'name',
                label: 'Name',
                type: 'text',
                required: true,
                autocomplete: 'name',
              },
              {
                name: 'ratePercent',
                label: 'Rate in percent',
                type: 'number',
                required: true,
                min: 0,
                max: 30,
              },
              {
                name: 'startsPercentQuota',
                label: 'Starts at percent of quota',
                type: 'number',
                min: 0,
                max: 200,
              },
              {
                name: 'period',
                label: 'Period',
                type: 'choice',
                required: true,
                options: toOptions(['Month', 'Quarter', 'Year']),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'incentive-forecast',
      title: 'Incentive forecast',
      intro: 'What you stand to earn if the deals close.',
      views: GOAL_VIEWS,
      all: 'goals',
      notes: [
        {
          heading: 'Paid on payment',
          text: 'Many plans pay only after the customer paid.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'dispute-an-incentive',
      title: 'Dispute an incentive',
      intro: 'Something looks wrong? Say what.',
      submit: 'Raise it',
      done: 'Your dispute is filed.',
      steps: [
        {
          name: 'Dispute',
          schema: {
            fields: [
              {
                name: 'payoutReference',
                label: 'Payout reference',
                type: 'text',
                required: true,
              },
              {
                name: 'expectedAmount',
                label: 'Expected amount',
                type: 'number',
                required: true,
                min: 0,
                max: 10000000,
              },
              {
                name: 'wrong',
                label: 'What is wrong?',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
