import { pagesOf } from '@marketplace/core/kinds/feature';
import { PlacesStore } from '@marketplace/warehouse/places/data-access';
import { STORAGE_PLACE_VIEWS } from '@marketplace/entities/storage-place/ui';

/** Where each thing lies. */
export const routes = pagesOf(
  {
    domain: 'warehouse/places',
    access: 'permission',
    store: PlacesStore,
    views: STORAGE_PLACE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'storage-places',
      title: 'Storage places',
      intro: 'Every shelf, bay and locked cabinet, and how full it is.',
    },
    {
      page: 'detail',
      name: 'storage-place',
      title: 'Storage place',
    },
    {
      page: 'overview',
      name: 'warehouse-plan',
      title: 'Warehouse plan',
      intro: 'Zone by zone, where there is room and where it is getting tight.',
      notes: [
        {
          heading: 'Reading the plan',
          text: 'Full places come first. A blocked place keeps its goods, but takes nothing new.',
        },
      ],
    },
  ],
);
