import { pagesOf } from '@marketplace/core/kinds/feature';

/** What people look for right now. */
export const routes = pagesOf({ domain: 'discovery/trends' }, [
  {
    page: 'own',
    name: 'trends',
    title: 'What grows right now',
    load: async () =>
      (await import('@marketplace/discovery/trends/feature-trends')).TrendsPage,
  },
]);
