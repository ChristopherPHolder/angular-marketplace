import { pagesOf } from '@marketplace/core/kinds/feature';
import { PackagesStore } from '@marketplace/platform/packages/data-access';
import { CLIENT_VIEWS } from '@marketplace/entities/client/ui';

/** What clients pay for. */
export const routes = pagesOf(
  {
    domain: 'platform/packages',
    access: 'permission',
    isAlwaysOn: true,
    store: PackagesStore,
    views: CLIENT_VIEWS,
  },
  [
    {
      page: 'own-list',
      name: 'packages',
      title: 'Packages',
      intro: 'What clients can choose from.',
      columns: [
        { name: 'answerPackage', label: 'Package', type: 'text' },
        { name: 'markets', label: 'Markets', type: 'number' },
        { name: 'listings', label: 'Listings', type: 'number' },
        { name: 'perMonth', label: 'Per month', type: 'number' },
      ],
    },
    {
      page: 'detail',
      name: 'package',
      title: 'Package',
    },
  ],
);
