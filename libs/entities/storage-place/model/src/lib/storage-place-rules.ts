import type { StoragePlace } from './storage-place';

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
