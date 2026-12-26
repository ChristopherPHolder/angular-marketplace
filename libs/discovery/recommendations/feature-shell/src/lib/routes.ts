import { pagesOf } from '@marketplace/core/kinds/feature';

/** What might suit somebody, from what they looked at. */
export const routes = pagesOf({ domain: 'discovery/recommendations' }, [
  {
    page: 'own',
    name: 'picked-for-you',
    title: 'Picked for you',
    signedIn: true,
    load: async () =>
      (
        await import(
          '@marketplace/discovery/recommendations/feature-picked-for-you'
        )
      ).PickedForYouPage,
  },
]);
