import { pagesOf } from '@marketplace/core/kinds/feature';
import { NameChecksStore } from '@marketplace/compliance/name-checks/data-access';
import { CASE_VIEWS } from '@marketplace/entities/case/ui';

/** Comparing names with lists of people we may not serve. */
export const routes = pagesOf(
  {
    domain: 'compliance/name-checks',
    access: 'permission',
    store: NameChecksStore,
    views: CASE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'name-checks',
      title: 'Name checks',
      intro: 'Names that looked like a hit, and need a person.',
      always: { topic: 'account' },
    },
    {
      page: 'detail',
      name: 'name-check',
      title: 'Name check',
    },
  ],
);
