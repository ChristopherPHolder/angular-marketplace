import {
  ShipmentLoader,
  ShipmentRepository,
} from '@marketplace/entities/shipment/data-access';
import {
  SHIPMENT_DIRECTION_OPTIONS,
  SHIPMENT_STATUSES,
  Shipment,
  shipmentTitle,
} from '@marketplace/entities/shipment/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load deliveries, and what is worth knowing about each. */
export const shipmentData = recordData<Shipment>({
  loader: ShipmentLoader,
  repository: ShipmentRepository,
  label: 'Delivery',
  failed: 'We couldn’t load the deliveries',
  titleOf: shipmentTitle,
  sort: '-sentAt',
  statuses: SHIPMENT_STATUSES,
  choices: { status: SHIPMENT_STATUSES, direction: SHIPMENT_DIRECTION_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'cost', label: 'Cost', kind: 'money' },
    { name: 'direction', label: 'Direction', kind: 'choice' },
  ],
});
