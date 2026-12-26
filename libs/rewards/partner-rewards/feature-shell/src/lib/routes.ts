import { REWARD_VIEWS } from '@marketplace/entities/reward/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PartnerRewardsStore } from '@marketplace/rewards/partner-rewards/data-access';
import { PARTNER_VIEWS } from '@marketplace/entities/partner/ui';

/** Other firms where points count too. */
export const routes = pagesOf(
  {
    domain: 'rewards/partner-rewards',
    access: 'permission',
    store: PartnerRewardsStore,
    views: PARTNER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'reward-partners',
      title: 'Reward partners',
      intro: 'Who accepts and issues our points.',
    },
    {
      page: 'detail',
      name: 'reward-partner',
      title: 'Reward partner',
      views: REWARD_VIEWS,
      one: 'reward',
      all: 'rewards',
    },
    {
      page: 'ask',
      name: 'add-a-reward-partner',
      title: 'Add a reward partner',
      intro: 'Invite a firm whose customers match ours.',
      submit: 'Send the offer',
      done: 'The partner gets our terms.',
      steps: [
        {
          name: 'Partner',
          schema: {
            fields: [
              {
                name: 'firmName',
                label: 'Firm name',
                type: 'text',
                required: true,
              },
              {
                name: 'contactEMail',
                label: 'Contact e-mail',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Terms',
          schema: {
            fields: [
              {
                name: 'ourPointsPer',
                label: 'Our points per partner point',
                type: 'number',
                min: 0,
                max: 100,
              },
              {
                name: 'theyCanIssue',
                label: 'They can issue points',
                type: 'yes-no',
              },
              { name: 'start', label: 'Start', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'partner-exchange',
      title: 'Partner exchange',
      intro: 'Points that moved to and from partners.',
      views: REWARD_VIEWS,
      all: 'rewards',
    },
    {
      page: 'ask',
      name: 'settle-with-a-partner',
      title: 'Settle with a partner',
      intro: 'Square what each side owes for a period.',
      submit: 'Start the settlement',
      done: 'The statement is on its way to finance.',
      steps: [
        {
          name: 'Settlement',
          schema: {
            fields: [
              {
                name: 'partnerName',
                label: 'Partner name',
                type: 'text',
                required: true,
              },
              { name: 'from', label: 'From', type: 'date', required: true },
              { name: 'until', label: 'Until', type: 'date', required: true },
            ],
          },
        },
        {
          name: 'Money',
          schema: {
            fields: [
              {
                name: 'agreedRatePer',
                label: 'Agreed rate per point',
                type: 'number',
                min: 0,
                max: 10,
              },
              {
                name: 'attachStatement',
                label: 'Attach statement',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
