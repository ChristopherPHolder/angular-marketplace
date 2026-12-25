import { USER_VIEWS } from '@marketplace/entities/user/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { MembershipsStore } from '@marketplace/recurring/memberships/data-access';
import { PLAN_VIEWS } from '@marketplace/entities/plan/ui';

/** Tiers that give members more. */
export const routes = pagesOf(
  {
    domain: 'recurring/memberships',
    access: 'permission',
    store: MembershipsStore,
    views: PLAN_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'member-tiers',
      title: 'Member tiers',
      intro: 'Every tier, its price and members.',
    },
    {
      page: 'detail',
      name: 'member-tier',
      title: 'Member tier',
    },
    {
      page: 'create',
      name: 'create-a-member-tier',
      title: 'Create a member tier',
      intro: 'Add a level with its own price and benefits.',
      submit: 'Create it',
      done: 'The tier is ready.',
    },
    {
      page: 'overview',
      name: 'membership-value',
      title: 'Membership value',
      intro: 'What members get and what they spend.',
      views: USER_VIEWS,
      all: 'users',
      notes: [
        {
          heading: 'Used benefits',
          text: 'A benefit nobody claims adds cost but no loyalty.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'move-members-between-tiers',
      title: 'Move members between tiers',
      intro: 'Shift members up or down.',
      submit: 'Move them',
      done: 'Moved. They see their new benefits.',
      about: 'user',
      steps: [
        {
          name: 'Move',
          schema: {
            fields: [
              {
                name: 'fromTier',
                label: 'From tier',
                type: 'text',
                required: true,
              },
              { name: 'tier', label: 'To tier', type: 'text', required: true },
              {
                name: 'membersEMails',
                label: 'Members’ e-mails, one per line',
                type: 'long-text',
                required: true,
              },
              { name: 'tellThem', label: 'Tell them', type: 'yes-no' },
            ],
          },
        },
      ],
    },
  ],
);
