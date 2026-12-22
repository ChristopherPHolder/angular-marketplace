import type { Season } from './season';
import type { SeasonStatus } from './season-options';

/** What to call one, in a list or a page title. */
export function seasonTitle(season: Season): string {
  return season.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<SeasonStatus, readonly SeasonStatus[]>> = {
  draft: ['on-sale'],
  'on-sale': ['ended'],
  ended: ['on-sale'],
};

const OPEN: readonly SeasonStatus[] = ['draft'];

export function nextSeasonStatuses({
  status,
}: Pick<Season, 'status'>): readonly SeasonStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canSeasonBecome(
  { status }: Pick<Season, 'status'>,
  next: SeasonStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isSeasonOpen({ status }: Pick<Season, 'status'>): boolean {
  return OPEN.includes(status);
}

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
