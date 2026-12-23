import type { StoragePlace } from './storage-place';
import {
  STORAGE_PLACE_STATUSES,
  STORAGE_PLACE_ZONE_OPTIONS,
} from './storage-place-options';
import { number, object, oneOf, text } from './readers';

const read = object<StoragePlace>(
  {
    id: text,
    status: oneOf(STORAGE_PLACE_STATUSES),
    code: text,
    zone: oneOf(STORAGE_PLACE_ZONE_OPTIONS),
    capacity: number,
    used: number,
    column: number,
    row: number,
  },
  {
    storeId: text,
    storeName: text,
    note: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readStoragePlace(value: unknown): StoragePlace | undefined {
  return read(value);
}
