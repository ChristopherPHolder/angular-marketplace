import { pagesOf } from '@marketplace/core/kinds/feature';

/** What might suit somebody, from what they looked at. */
export const routes = pagesOf({ domain: 'discovery/recommendations' }, [
  {
    page: 'own',
    name: 'picked-for-you',
    title: 'Picked for you',
    load: async () =>
      (
        await import(
          '@marketplace/discovery/recommendations/feature-picked-for-you'
        )
      ).PickedForYouPage,
  },
  {
    page: 'own',
    name: 'looked-at',
    title: 'What you looked at',
    load: async () =>
      (await import('@marketplace/discovery/recommendations/feature-looked-at'))
        .LookedAtPage,
  },
]);
