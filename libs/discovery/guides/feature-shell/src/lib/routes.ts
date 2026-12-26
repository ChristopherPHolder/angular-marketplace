import { pagesOf } from '@marketplace/core/kinds/feature';
import { GuidesStore } from '@marketplace/discovery/guides/data-access';
import { GUIDE_VIEWS } from '@marketplace/entities/guide/ui';

/** Advice that helps people choose. */
export const routes = pagesOf(
  {
    domain: 'discovery/guides',
    store: GuidesStore,
    views: GUIDE_VIEWS,
    isOnShow: true,
  },
  [
    {
      page: 'own',
      name: 'guide-index',
      title: 'Guides and advice',
      load: async () =>
        (await import('@marketplace/discovery/guides/feature-guide-index'))
          .GuideIndexPage,
    },
    {
      page: 'own',
      name: 'guide',
      title: 'Guide',
      needsId: true,
      load: async () =>
        (await import('@marketplace/discovery/guides/feature-guide')).GuidePage,
    },
    {
      page: 'detail',
      name: 'guide-topic',
      title: 'Guide topic',
    },
  ],
);
