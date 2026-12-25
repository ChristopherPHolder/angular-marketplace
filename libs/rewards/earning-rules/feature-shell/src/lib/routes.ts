import { toOptions } from '@marketplace/core/forms/util';
import { REWARD_VIEWS } from '@marketplace/entities/reward/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { EarningRulesStore } from '@marketplace/rewards/earning-rules/data-access';
import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';

/** What earns points, and how many. */
export const routes = pagesOf(
  {
    domain: 'rewards/earning-rules',
    access: 'permission',
    store: EarningRulesStore,
    views: BUSINESS_RULE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'earning-rules',
      title: 'Earning rules',
      intro: 'The ways members collect.',
    },
    {
      page: 'detail',
      name: 'earning-rule',
      title: 'Earning rule',
    },
    {
      page: 'ask',
      name: 'create-an-earning-rule',
      title: 'Create an earning rule',
      intro: 'Reward the behaviour you want to see again.',
      submit: 'Save the rule',
      done: 'It is a draft until you activate it.',
      steps: [
        {
          name: 'Earn',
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
                name: 'forWhat',
                label: 'For what',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Buying',
                  'Reviewing',
                  'Referring',
                  'Visiting',
                ]),
              },
            ],
          },
        },
        {
          name: 'Rate',
          schema: {
            fields: [
              {
                name: 'pointsPerEuro',
                label: 'Points per euro',
                type: 'number',
                min: 0,
                max: 100,
              },
              {
                name: 'fixedPoints',
                label: 'Fixed points',
                type: 'number',
                min: 0,
                max: 10000,
              },
              {
                name: 'capPerMonth',
                label: 'Cap per month',
                type: 'number',
                min: 0,
                max: 100000,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'points-issued',
      title: 'Points issued',
      intro: 'Points given out, rule by rule and week by week.',
      views: REWARD_VIEWS,
      all: 'rewards',
    },
    {
      page: 'ask',
      name: 'run-a-double-points-day',
      title: 'Run a double points day',
      intro: 'A short push for a quiet day.',
      submit: 'Plan the day',
      done: 'Members will earn double on that day.',
      steps: [
        {
          name: 'Day',
          schema: {
            fields: [
              {
                name: 'whichDay',
                label: 'Which day',
                type: 'date',
                required: true,
              },
              { name: 'category', label: 'Category', type: 'text' },
              {
                name: 'announceBeforehand',
                label: 'Announce it beforehand',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
