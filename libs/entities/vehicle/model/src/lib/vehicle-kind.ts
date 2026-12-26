import { describeKind } from '@marketplace/core/kinds/util';

import type { Vehicle } from './vehicle';
import { VEHICLE_KIND_OPTIONS, VEHICLE_STATUSES } from './vehicle-options';

/** Everything the shared views, pages, stores and sources know about vehicles. */
export const VEHICLE_KIND = describeKind<Vehicle>({
  name: 'vehicle',
  plural: 'vehicles',
  label: 'Vehicle',
  labelMany: 'Vehicles',
  icon: 'truck',
  title: 'name',
  sort: 'name',
  search: ['name', 'plate', 'note'],
  statuses: VEHICLE_STATUSES,
  look: {
    subtitle: 'plate',
    facts: ['kind', 'payload', 'inspectionDueAt'],
    text: 'note',
    moment: 'inspectionDueAt',
    highlighted: ['kilometres'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    { name: 'plate', label: 'Plate', kind: 'text' },
    {
      name: 'kind',
      label: 'Kind',
      kind: 'choice',
      options: VEHICLE_KIND_OPTIONS,
    },
    { name: 'payload', label: 'Carries', kind: 'number', unit: 'kilogram' },
    { name: 'kilometres', label: 'Driven', kind: 'number', unit: 'kilometer' },
    { name: 'inspectionDueAt', label: 'Inspection due', kind: 'date' },
    { name: 'electric', label: 'Electric', kind: 'flag' },
    { name: 'note', label: 'Note', kind: 'long-text', optional: true },
  ],
});
