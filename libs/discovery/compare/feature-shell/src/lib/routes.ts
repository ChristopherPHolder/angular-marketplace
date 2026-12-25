import { pagesOf } from '@marketplace/core/kinds/feature';

/** A few listings side by side. */
export const routes = pagesOf({ domain: 'discovery/compare' }, [
  {
    page: 'own',
    name: 'compare',
    title: 'Compare',
    load: async () =>
      (await import('@marketplace/discovery/compare/feature-compare'))
        .ComparePage,
  },
]);
