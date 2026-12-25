import { describeKind } from '@marketplace/core/kinds/util';

import type { DeliveryArea } from './delivery-area';
import { DELIVERY_AREA_STATUSES } from './delivery-area-options';

/** Everything the shared views, pages, stores and sources know about delivery areas. */
export const DELIVERY_AREA_KIND = describeKind<DeliveryArea>({
  name: 'delivery-area',
  plural: 'delivery-areas',
  label: 'Delivery area',
  labelMany: 'Delivery areas',
  icon: 'globe',
  title: 'name',
  sort: 'name',
  search: ['name', 'postalCodes'],
  statuses: DELIVERY_AREA_STATUSES,
  look: {
    subtitle: 'name',
    amount: 'fee',
    facts: ['leadDays', 'freeFrom', 'sameDay'],
    highlighted: ['postalCodes', 'weekdays'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    { name: 'postalCodes', label: 'Postal codes', kind: 'list' },
    { name: 'fee', label: 'Delivery fee', kind: 'money' },
    { name: 'freeFrom', label: 'Free from', kind: 'money', optional: true },
    { name: 'leadDays', label: 'Arrives after', kind: 'number', unit: 'day' },
    { name: 'weekdays', label: 'Delivery days', kind: 'list' },
    { name: 'sameDay', label: 'Same day possible', kind: 'flag' },
  ],
});
