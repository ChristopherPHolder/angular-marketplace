import {
  StoragePlaceLoader,
  StoragePlaceRepository,
} from '@marketplace/entities/storage-place/data-access';
import {
  STORAGE_PLACE_STATUSES,
  STORAGE_PLACE_ZONE_OPTIONS,
  StoragePlace,
  storagePlaceTitle,
} from '@marketplace/entities/storage-place/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load storage places, and what is worth knowing about each. */
export const storagePlaceData = recordData<StoragePlace>({
  loader: StoragePlaceLoader,
  repository: StoragePlaceRepository,
  label: 'Storage place',
  failed: 'We couldn’t load the storage places',
  titleOf: storagePlaceTitle,
  sort: 'code',
  statuses: STORAGE_PLACE_STATUSES,
  choices: { status: STORAGE_PLACE_STATUSES, zone: STORAGE_PLACE_ZONE_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'zone', label: 'Zone', kind: 'choice' },
    { name: 'capacity', label: 'Holds', kind: 'number' },
  ],
});
