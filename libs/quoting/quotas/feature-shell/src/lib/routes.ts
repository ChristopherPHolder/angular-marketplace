import { USER_VIEWS } from '@marketplace/entities/user/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { QuotasStore } from '@marketplace/quoting/quotas/data-access';
import { GOAL_VIEWS } from '@marketplace/entities/goal/ui';

/** Targets for each seller. */
export const routes = pagesOf(
  {
    domain: 'quoting/quotas',
    access: 'permission',
    store: QuotasStore,
    views: GOAL_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'sales-quotas',
      title: 'Sales quotas',
      intro: 'Targets and progress for every person.',
    },
    {
      page: 'detail',
      name: 'sales-quota',
      title: 'Sales quota',
    },
    {
      page: 'create',
      name: 'set-a-quota',
      title: 'Set a quota',
      intro: 'Give a person or team a target.',
      submit: 'Set it',
      done: 'The quota is set.',
    },
    {
      page: 'overview',
      name: 'quota-attainment',
      title: 'Quota attainment',
      intro: 'Who is ahead and who needs help.',
      views: USER_VIEWS,
      all: 'users',
      notes: [
        {
          heading: 'Fair targets',
          text: 'A quota should fit the territory behind it.',
        },
      ],
    },
    {
      page: 'change',
      name: 'adjust-a-quota',
      title: 'Adjust a quota',
      intro: 'Change a target when the territory changes.',
      submit: 'Save the change',
      done: 'The new target applies.',
    },
  ],
);
