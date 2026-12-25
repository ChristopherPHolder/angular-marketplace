import { USER_VIEWS } from '@marketplace/entities/user/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { TiersProgramStore } from '@marketplace/rewards/tiers-program/data-access';
import { PLAN_VIEWS } from '@marketplace/entities/plan/ui';

/** Levels members climb, and what each one gives. */
export const routes = pagesOf(
  {
    domain: 'rewards/tiers-program',
    access: 'permission',
    store: TiersProgramStore,
    views: PLAN_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'loyalty-levels',
      title: 'Loyalty levels',
      intro: 'The steps of the programme, lowest first.',
    },
    {
      page: 'detail',
      name: 'loyalty-level',
      title: 'Loyalty level',
    },
    {
      page: 'ask',
      name: 'design-a-loyalty-level',
      title: 'Design a loyalty level',
      intro: 'Give members a next step worth reaching.',
      submit: 'Save the level',
      done: 'The level is drafted.',
      about: 'user',
      steps: [
        {
          name: 'Level',
          schema: {
            fields: [
              {
                name: 'nameLevel',
                label: 'Name of the level',
                type: 'text',
                required: true,
              },
              {
                name: 'pointsNeededYear',
                label: 'Points needed in a year',
                type: 'number',
                required: true,
                min: 0,
                max: 1000000,
              },
            ],
          },
        },
        {
          name: 'Benefits',
          schema: {
            fields: [
              {
                name: 'membersGet',
                label: 'What members get',
                type: 'long-text',
                required: true,
              },
              { name: 'freeDelivery', label: 'Free delivery', type: 'yes-no' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'level-movement',
      title: 'Level movement',
      intro: 'Who climbed, who slipped and who is close.',
      views: USER_VIEWS,
      all: 'users',
    },
    {
      page: 'ask',
      name: 'grant-a-level',
      title: 'Grant a level',
      intro: 'Lift somebody for a time, as a thank you.',
      submit: 'Grant it',
      done: 'The member has the level now.',
      about: 'user',
      steps: [
        {
          name: 'Grant',
          schema: {
            fields: [
              {
                name: 'memberEMail',
                label: 'Member e-mail',
                type: 'text',
                required: true,
              },
              { name: 'level', label: 'Level', type: 'text', required: true },
              { name: 'until', label: 'Until', type: 'date', required: true },
              { name: 'why', label: 'Why', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
