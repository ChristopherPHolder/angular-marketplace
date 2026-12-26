import { pagesOf } from '@marketplace/core/kinds/feature';

/** What was found. */
export const routes = pagesOf({ domain: 'search/results', isAlwaysOn: true }, [
  {
    page: 'own',
    name: 'results',
    title: 'Results',
    load: async () =>
      (await import('@marketplace/search/results/feature-results')).ResultsPage,
  },
]);
