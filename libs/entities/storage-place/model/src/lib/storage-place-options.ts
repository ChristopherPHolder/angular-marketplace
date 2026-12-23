/** One of a few answers. The label is in English, for the `text` pipe. */
export interface StoragePlaceOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type StoragePlaceStatus = 'open' | 'blocked' | 'closed';

/** In the order things usually go. */
export const STORAGE_PLACE_STATUSES: readonly StoragePlaceOption<StoragePlaceStatus>[] =
  [
    { value: 'open', label: 'In use', tone: 'success' },
    { value: 'blocked', label: 'Blocked', tone: 'warning' },
    { value: 'closed', label: 'Closed', tone: 'neutral' },
  ];

export type StoragePlaceZone =
  | 'shelf'
  | 'bulk'
  | 'cold'
  | 'locked'
  | 'goods-in'
  | 'dispatch'
  | 'returns'
  | 'shop';

export const STORAGE_PLACE_ZONE_OPTIONS: readonly StoragePlaceOption<StoragePlaceZone>[] =
  [
    { value: 'shelf', label: 'Shelves', tone: 'primary' },
    { value: 'bulk', label: 'Large goods', tone: 'neutral' },
    { value: 'cold', label: 'Cold room', tone: 'neutral' },
    { value: 'locked', label: 'Locked room', tone: 'warning' },
    { value: 'goods-in', label: 'Goods in', tone: 'success' },
    { value: 'dispatch', label: 'Dispatch', tone: 'success' },
    { value: 'returns', label: 'Returns', tone: 'neutral' },
    { value: 'shop', label: 'Shop floor', tone: 'neutral' },
  ];

/** How to show an answer: `storagePlaceOption(STORAGE_PLACE_STATUSES, storagePlace.status)`. */
export function storagePlaceOption<Value extends string>(
  options: readonly StoragePlaceOption<Value>[],
  value: Value,
): StoragePlaceOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
