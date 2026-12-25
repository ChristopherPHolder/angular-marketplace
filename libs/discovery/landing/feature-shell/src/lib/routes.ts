import { pagesOf } from '@marketplace/core/kinds/feature';

/** What people see first in a market. */
export const routes = pagesOf(
  { domain: 'discovery/landing', isAlwaysOn: true },
  [
    {
      page: 'own',
      name: 'landing',
      title: 'Landing',
      load: async () =>
        (await import('@marketplace/discovery/landing/feature-landing'))
          .LandingPage,
    },
  ],
);
