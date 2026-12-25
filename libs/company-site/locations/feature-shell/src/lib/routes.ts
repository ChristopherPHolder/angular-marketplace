import { pagesOf } from '@marketplace/core/kinds/feature';
import { LocationsStore } from '@marketplace/company-site/locations/data-access';
import { STORE_VIEWS } from '@marketplace/entities/store/ui';

/** Where to find the company. */
export const routes = pagesOf(
  {
    domain: 'company-site/locations',
    store: LocationsStore,
    views: STORE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'offices',
      title: 'Offices',
      intro: 'Our offices and when they are open.',
      asCards: true,
    },
    {
      page: 'detail',
      name: 'office',
      title: 'Office',
    },
  ],
);
