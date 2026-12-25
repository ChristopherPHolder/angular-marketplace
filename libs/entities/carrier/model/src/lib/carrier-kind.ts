import { describeKind } from '@marketplace/core/kinds/util';

import type { Carrier } from './carrier';
import { CARRIER_STATUSES } from './carrier-options';

/** Everything the shared views, pages, stores and sources know about carriers. */
export const CARRIER_KIND = describeKind<Carrier>({
  name: 'carrier',
  plural: 'carriers',
  label: 'Carrier',
  labelMany: 'Carriers',
  icon: 'truck',
  title: 'name',
  sort: 'name',
  search: ['name', 'code', 'addressName'],
  statuses: CARRIER_STATUSES,
  way: ['setup', 'active', 'ended'],
  look: {
    subtitle: 'code',
    facts: ['onTime', 'maxWeight', 'services'],
    highlighted: ['onTime'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    { name: 'code', label: 'Short code', kind: 'text' },
    {
      name: 'addressId',
      label: 'Depot',
      kind: 'reference',
      optional: true,
      to: 'address',
      nameField: 'addressName',
    },
    { name: 'services', label: 'Services', kind: 'list' },
    { name: 'countries', label: 'Delivers to', kind: 'list' },
    {
      name: 'maxWeight',
      label: 'Heaviest parcel',
      kind: 'number',
      unit: 'kilogram',
    },
    { name: 'onTime', label: 'On time', kind: 'percentage', system: true },
    { name: 'tracking', label: 'Parcels can be followed', kind: 'flag' },
  ],
});
