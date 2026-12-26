import { pagesOf } from '@marketplace/core/kinds/feature';
import { DeliveryAreasStore } from '@marketplace/fleet/delivery-areas/data-access';
import { DELIVERY_AREA_VIEWS } from '@marketplace/entities/delivery-area/ui';

/** Where you deliver yourself. */
export const routes = pagesOf(
  {
    domain: 'fleet/delivery-areas',
    access: 'permission',
    store: DeliveryAreasStore,
    views: DELIVERY_AREA_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'delivery-areas',
      title: 'Delivery areas',
      intro:
        'Each district, what delivery costs there, and how soon it arrives.',
    },
    {
      page: 'detail',
      name: 'delivery-area',
      title: 'Delivery area',
    },
    {
      page: 'create',
      name: 'draw-a-delivery-area',
      title: 'Draw a delivery area',
      intro: 'Start small. You can add postal codes later.',
      submit: 'Save the area',
      done: 'Saved. Buyers there can choose your own delivery.',
    },
  ],
);
