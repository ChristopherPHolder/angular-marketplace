import { toOptions } from '@marketplace/core/forms/util';
import { REWARD_VIEWS } from '@marketplace/entities/reward/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/rewards/home/data-access';
import { USER_VIEWS } from '@marketplace/entities/user/ui';

/** Members who collect points, and what they hold. */
export const routes = pagesOf(
  {
    domain: 'rewards/home',
    access: 'permission',
    store: HomeStore,
    views: USER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'reward-members',
      title: 'Reward members',
      intro: 'Who collects, how much they hold and when it lapses.',
      always: { role: 'member' },
    },
    {
      page: 'detail',
      name: 'reward-account',
      title: 'Reward account',
    },
    {
      page: 'ask',
      name: 'credit-points-by-hand',
      title: 'Credit points by hand',
      intro: 'Make good on something the system missed.',
      submit: 'Credit the points',
      done: 'The points are on the account.',
      about: 'user',
      steps: [
        {
          name: 'Member',
          schema: {
            fields: [
              {
                name: 'memberEMail',
                label: 'Member e-mail',
                type: 'text',
                required: true,
              },
              {
                name: 'pointsAdd',
                label: 'Points to add',
                type: 'number',
                required: true,
                min: 1,
                max: 100000,
              },
            ],
          },
        },
        {
          name: 'Reason',
          schema: {
            fields: [
              {
                name: 'why',
                label: 'Why',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Missing purchase',
                  'Apology',
                  'Contest prize',
                  'Correction',
                ]),
              },
              { name: 'note', label: 'Note', type: 'long-text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'program-overview',
      title: 'Program overview',
      intro: 'Members, points issued and points used.',
      views: REWARD_VIEWS,
      all: 'rewards',
    },
    {
      page: 'ask',
      name: 'expire-points-in-bulk',
      title: 'Expire points in bulk',
      intro: 'Clear old points, with warning given first.',
      submit: 'Expire them',
      done: 'The points lapse on the day chosen.',
      about: 'user',
      steps: [
        {
          name: 'Which',
          schema: {
            fields: [
              {
                name: 'earnedBefore',
                label: 'Earned before',
                type: 'date',
                required: true,
              },
              {
                name: 'lapse',
                label: 'Lapse on',
                type: 'date',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Care',
          schema: {
            fields: [
              {
                name: 'daysWarning',
                label: 'Days of warning',
                type: 'number',
                min: 0,
                max: 90,
              },
              {
                name: 'skipMembersActive',
                label: 'Skip members active this month',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
