import { describeKind } from '@marketplace/core/kinds/util';

import type { StoragePlace } from './storage-place';
import {
  STORAGE_PLACE_STATUSES,
  STORAGE_PLACE_ZONE_OPTIONS,
} from './storage-place-options';

/** Everything the shared views, pages, stores and sources know about storage places. */
export const STORAGE_PLACE_KIND = describeKind<StoragePlace>({
  name: 'storage-place',
  plural: 'storage-places',
  label: 'Storage place',
  labelMany: 'Storage places',
  icon: 'grid',
  title: 'code',
  sort: 'code',
  search: ['code', 'zone', 'storeName', 'note'],
  statuses: STORAGE_PLACE_STATUSES,
  look: {
    subtitle: 'storeName',
    facts: ['zone', 'used', 'capacity'],
    text: 'note',
    highlighted: ['capacity', 'used'],
  },
  fields: [
    { name: 'code', label: 'Place', kind: 'text' },
    {
      name: 'zone',
      label: 'Zone',
      kind: 'choice',
      options: STORAGE_PLACE_ZONE_OPTIONS,
    },
    {
      name: 'storeId',
      label: 'In which store',
      kind: 'reference',
      optional: true,
      to: 'store',
      nameField: 'storeName',
    },
    { name: 'capacity', label: 'Holds', kind: 'number' },
    { name: 'used', label: 'In it', kind: 'number', system: true },
    { name: 'column', label: 'Column on the plan', kind: 'number' },
    { name: 'row', label: 'Row on the plan', kind: 'number' },
    { name: 'note', label: 'Note', kind: 'text', optional: true },
  ],
});
