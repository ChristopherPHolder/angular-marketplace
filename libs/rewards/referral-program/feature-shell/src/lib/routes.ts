import { USER_VIEWS } from '@marketplace/entities/user/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ReferralProgramStore } from '@marketplace/rewards/referral-program/data-access';
import { CAMPAIGN_VIEWS } from '@marketplace/entities/campaign/ui';

/** Members bringing their friends. */
export const routes = pagesOf(
  {
    domain: 'rewards/referral-program',
    access: 'permission',
    store: ReferralProgramStore,
    views: CAMPAIGN_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'referrals',
      title: 'Referrals',
      intro: 'Invitations and what became of them.',
      views: USER_VIEWS,
      all: 'users',
    },
    {
      page: 'detail',
      name: 'referral',
      title: 'Referral',
      views: USER_VIEWS,
      one: 'user',
      all: 'users',
    },
    {
      page: 'settings',
      name: 'set-referral-terms',
      title: 'Set referral terms',
      intro: 'Say what each side gets, and what has to happen first.',
      submit: 'Save the terms',
      done: 'New invitations follow these terms.',
      steps: [
        {
          name: 'Reward',
          schema: {
            fields: [
              {
                name: 'pointsOneInviting',
                label: 'Points for the one inviting',
                type: 'number',
                required: true,
                min: 0,
                max: 100000,
              },
              {
                name: 'voucherFriend',
                label: 'Voucher for the friend',
                type: 'number',
                min: 0,
                max: 1000,
              },
            ],
          },
        },
        {
          name: 'Conditions',
          schema: {
            fields: [
              {
                name: 'friendsFirstOrder',
                label: 'Friend’s first order at least',
                type: 'number',
                min: 0,
                max: 10000,
              },
              {
                name: 'daysQualify',
                label: 'Days to qualify',
                type: 'number',
                required: true,
                min: 1,
                max: 365,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'referral-growth',
      title: 'Referral growth',
      intro: 'New members who came through a friend.',
    },
    {
      page: 'ask',
      name: 'reject-a-referral',
      title: 'Reject a referral',
      intro: 'Turn down an invitation that bends the rules.',
      submit: 'Reject it',
      done: 'The reward will not be paid.',
      about: 'user',
      steps: [
        {
          name: 'Referral',
          schema: {
            fields: [
              {
                name: 'referralNumber',
                label: 'Referral number',
                type: 'text',
                required: true,
              },
              {
                name: 'ground',
                label: 'Ground',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Same household',
                  'Fake account',
                  'Order cancelled',
                  'Own second account',
                ]),
              },
            ],
          },
        },
        {
          name: 'Message',
          schema: {
            fields: [
              {
                name: 'tellMemberWhy',
                label: 'Tell the member why',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
