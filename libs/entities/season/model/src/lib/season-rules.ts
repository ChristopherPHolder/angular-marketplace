import type { Season } from './season';

/** `undefined` when there is no limit. */
export function seasonsLeft({
  atMost,
  sold,
}: Pick<Season, 'atMost' | 'sold'>): number | undefined {
  return atMost === undefined ? undefined : Math.max(0, atMost - sold);
}

/** Why it can't be like this, in words for people. */
export function seasonProblem({
  status,
  eventIds,
  startsAt,
  endsAt,
  discount,
}: Season): string | undefined {
  if (endsAt <= startsAt) return 'It ends before it starts';
  if (discount < 0 || discount > 100) return 'The discount makes no sense';
  if (status === 'on-sale' && eventIds.length < 2)
    return 'A season has two events or more';
  return undefined;
}
