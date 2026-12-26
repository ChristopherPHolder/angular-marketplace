import { pagesOf } from '@marketplace/core/kinds/feature';
import { searchAhead } from '@marketplace/core/search/data-access';

/** What was found. */
export const routes = pagesOf({ domain: 'search/results', isAlwaysOn: true }, [
  {
    page: 'own',
    name: 'results',
    title: 'Results',
    ahead: ({ params }) => searchAhead(params),
    load: async () =>
      (await import('@marketplace/search/results/feature-results')).ResultsPage,
  },
]);
