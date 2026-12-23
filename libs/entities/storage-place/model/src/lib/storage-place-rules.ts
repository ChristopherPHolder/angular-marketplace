import type { StoragePlace } from './storage-place';
import type { StoragePlaceStatus } from './storage-place-options';

/** What to call one, in a list or a page title. */
export function storagePlaceTitle(storagePlace: StoragePlace): string {
  return storagePlace.code;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<
  Record<StoragePlaceStatus, readonly StoragePlaceStatus[]>
> = {
  open: ['blocked', 'closed'],
  blocked: ['open', 'closed'],
  closed: ['open'],
};

const OPEN: readonly StoragePlaceStatus[] = ['blocked'];

export function nextStoragePlaceStatuses({
  status,
}: Pick<StoragePlace, 'status'>): readonly StoragePlaceStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canStoragePlaceBecome(
  { status }: Pick<StoragePlace, 'status'>,
  next: StoragePlaceStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isStoragePlaceOpen({
  status,
}: Pick<StoragePlace, 'status'>): boolean {
  return OPEN.includes(status);
}

/** How many more things fit in. */
export function freeSpace({
  capacity,
  used,
}: Pick<StoragePlace, 'capacity' | 'used'>): number {
  return Math.max(0, capacity - used);
}

export function canStore(
  place: Pick<StoragePlace, 'capacity' | 'used' | 'status'>,
  quantity: number,
): boolean {
  return place.status === 'open' && quantity <= freeSpace(place);
}

/** Why it can't be like this. */
export function storagePlaceProblem({
  capacity,
  used,
  status,
  note,
}: StoragePlace): string | undefined {
  if (used < 0) return 'There can’t be less than nothing in it';
  if (used > capacity) return 'That doesn’t fit in';
  if (status === 'closed' && used > 0) return 'There is still something in it';
  if (status === 'blocked' && !note?.trim()) return 'Say why it is blocked';
  return undefined;
}
