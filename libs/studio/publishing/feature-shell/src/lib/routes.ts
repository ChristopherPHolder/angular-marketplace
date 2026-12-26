import { pagesOf } from '@marketplace/core/kinds/feature';

/** From draft to live. */
export const routes = pagesOf(
  { domain: 'studio/publishing', access: 'permission', isAlwaysOn: true },
  [
    {
      page: 'own',
      name: 'changes',
      title: 'Changes',
      load: async () =>
        (await import('@marketplace/studio/publishing/feature-changes'))
          .ChangesPage,
    },
    {
      page: 'own',
      name: 'publish',
      title: 'Publish',
      load: async () =>
        (await import('@marketplace/studio/publishing/feature-publish'))
          .PublishPage,
    },
    {
      page: 'own',
      name: 'versions',
      title: 'Versions',
      load: async () =>
        (await import('@marketplace/studio/publishing/feature-versions'))
          .VersionsPage,
    },
  ],
);
