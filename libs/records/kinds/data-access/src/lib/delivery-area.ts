import {
  DeliveryAreaLoader,
  DeliveryAreaRepository,
} from '@marketplace/entities/delivery-area/data-access';
import {
  DELIVERY_AREA_STATUSES,
  DeliveryArea,
  deliveryAreaTitle,
} from '@marketplace/entities/delivery-area/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load delivery areas, and what is worth knowing about each. */
export const deliveryAreaData = recordData<DeliveryArea>({
  loader: DeliveryAreaLoader,
  repository: DeliveryAreaRepository,
  label: 'Delivery area',
  failed: 'We couldn’t load the delivery areas',
  titleOf: deliveryAreaTitle,
  sort: 'name',
  statuses: DELIVERY_AREA_STATUSES,
  choices: { status: DELIVERY_AREA_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'fee', label: 'Delivery fee', kind: 'money' },
    {
      name: 'leadDays',
      label: 'Arrives after',
      kind: 'number',
      measure: 'day',
    },
  ],
});
