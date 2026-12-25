import { pagesOf } from '@marketplace/core/kinds/feature';
import { SourceCatalogStore } from '@marketplace/platform/source-catalog/data-access';

/** Systems a market can connect. */
export const routes = pagesOf(
  {
    domain: 'platform/source-catalog',
    access: 'permission',
    isAlwaysOn: true,
    store: SourceCatalogStore,
  },
  [
    {
      page: 'own-list',
      name: 'available-sources',
      title: 'Available sources',
      intro: 'What a market can get its things from.',
      columns: [
        { name: 'source', label: 'Source', type: 'text' },
        { name: 'gives', label: 'Gives', type: 'text' },
        { name: 'markets', label: 'Markets', type: 'number' },
        { name: 'since', label: 'Since', type: 'date' },
      ],
    },
  ],
);
