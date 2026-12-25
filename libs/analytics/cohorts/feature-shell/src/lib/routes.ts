import { pagesOf } from '@marketplace/core/kinds/feature';
import { CohortsStore } from '@marketplace/analytics/cohorts/data-access';

/** Who stays. */
export const routes = pagesOf(
  {
    domain: 'analytics/cohorts',
    access: 'permission',
    isAlwaysOn: true,
    store: CohortsStore,
  },
  [
    {
      page: 'own-list',
      name: 'cohorts',
      title: 'Cohorts',
      intro: 'Who came back after a week, a month and a quarter.',
      columns: [
        { name: 'joined', label: 'Joined', type: 'text' },
        { name: 'people', label: 'People', type: 'number' },
        { name: 'afterMonth', label: 'After a month', type: 'text' },
        { name: 'afterThreeMonths', label: 'After three months', type: 'text' },
      ],
    },
  ],
);
