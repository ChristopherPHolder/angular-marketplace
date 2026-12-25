import { describeKind } from '@marketplace/core/kinds/util';

import type { Shipment } from './shipment';
import {
  SHIPMENT_DIRECTION_OPTIONS,
  SHIPMENT_STATUSES,
} from './shipment-options';

/** Everything the shared views, pages, stores and sources know about deliveries. */
export const SHIPMENT_KIND = describeKind<Shipment>({
  name: 'shipment',
  plural: 'shipments',
  label: 'Delivery',
  labelMany: 'Deliveries',
  icon: 'truck',
  title: 'trackingNumber',
  sort: '-sentAt',
  search: ['trackingNumber', 'carrier', 'orderName', 'events'],
  statuses: SHIPMENT_STATUSES,
  way: ['preparing', 'sent', 'out-for-delivery', 'delivered'],
  look: {
    subtitle: 'carrier',
    facts: ['carrier', 'orderName', 'expectedAt'],
    moment: 'expectedAt',
  },
  isRecord: true,
  fields: [
    { name: 'trackingNumber', label: 'Tracking number', kind: 'text' },
    {
      name: 'orderId',
      label: 'Order',
      kind: 'reference',
      to: 'order',
      nameField: 'orderName',
    },
    { name: 'carrier', label: 'Carrier', kind: 'text' },
    {
      name: 'direction',
      label: 'Direction',
      kind: 'choice',
      options: SHIPMENT_DIRECTION_OPTIONS,
    },
    {
      name: 'fromAddressId',
      label: 'From',
      kind: 'reference',
      to: 'address',
      nameField: 'fromAddressName',
    },
    {
      name: 'toAddressId',
      label: 'To',
      kind: 'reference',
      to: 'address',
      nameField: 'toAddressName',
    },
    {
      name: 'weight',
      label: 'Weight',
      kind: 'number',
      unit: 'kilogram',
      isInternal: true,
    },
    { name: 'parcels', label: 'Parcels', kind: 'number', isInternal: true },
    {
      name: 'cost',
      label: 'Cost',
      kind: 'money',
      optional: true,
      isInternal: true,
    },
    {
      name: 'events',
      label: 'Where it was',
      kind: 'items',
      fields: [
        { name: 'at', label: 'When', kind: 'date' },
        { name: 'place', label: 'Place', kind: 'text' },
        { name: 'text', label: 'What happened', kind: 'text' },
      ],
    },
    { name: 'sentAt', label: 'Sent', kind: 'date', optional: true },
    { name: 'expectedAt', label: 'Arrives', kind: 'date', optional: true },
  ],
});
