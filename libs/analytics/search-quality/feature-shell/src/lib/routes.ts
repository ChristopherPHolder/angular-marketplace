import { SEARCH_QUALITY } from './reports';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SearchQualityStore } from '@marketplace/analytics/search-quality/data-access';

/** Whether people find things. */
export const routes = pagesOf(
  {
    domain: 'analytics/search-quality',
    access: 'permission',
    isAlwaysOn: true,
    store: SearchQualityStore,
  },
  [
    { page: 'report', name: 'search-quality', report: SEARCH_QUALITY },
    {
      page: 'own-list',
      name: 'searches-without-results',
      title: 'Searches without results',
      intro: 'People wanted this, and got nothing.',
      columns: [
        { name: 'typed', label: 'Typed', type: 'text' },
        { name: 'times', label: 'Times', type: 'number' },
        { name: 'answerTry', label: 'Try', type: 'text' },
      ],
    },
  ],
);
