import type {
  StoragePlaceStatus,
  StoragePlaceZone,
} from './storage-place-options';

/** One storage place, whichever source it comes from. */
export interface StoragePlace {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: StoragePlaceStatus;
  readonly code: string;
  readonly zone: StoragePlaceZone;
  readonly storeId?: string;
  readonly storeName?: string;
  readonly capacity: number;
  readonly used: number;
  readonly column: number;
  readonly row: number;
  readonly note?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type StoragePlaceDraft = Omit<
  StoragePlace,
  'id' | 'storeName' | 'used' | 'status'
> & {
  /** Without it, a new one starts as `open`. */
  readonly status?: StoragePlaceStatus;
};
