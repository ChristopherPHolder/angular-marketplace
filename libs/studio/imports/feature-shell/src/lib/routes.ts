import { pagesOf } from '@marketplace/core/kinds/feature';
import { ImportsStore } from '@marketplace/studio/imports/data-access';
import { SOURCE_CONNECTION_VIEWS } from '@marketplace/entities/source-connection/ui';

/** Bringing things over. */
export const routes = pagesOf(
  {
    domain: 'studio/imports',
    access: 'permission',
    isAlwaysOn: true,
    store: ImportsStore,
    views: SOURCE_CONNECTION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'import-runs',
      title: 'Import runs',
      intro: 'What came in, and what didn’t.',
    },
    {
      page: 'detail',
      name: 'import-run',
      title: 'Import run',
    },
  ],
);
