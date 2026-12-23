import type { LiveShow } from './live-show';
import type { LiveShowStatus } from './live-show-options';

/** What to call one, in a list or a page title. */
export function liveShowTitle(liveShow: LiveShow): string {
  return liveShow.title;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<LiveShowStatus, readonly LiveShowStatus[]>> = {
  scheduled: ['live', 'cancelled'],
  live: ['ended'],
  ended: [],
  cancelled: [],
};

const OPEN: readonly LiveShowStatus[] = ['scheduled', 'live'];

export function nextLiveShowStatuses({
  status,
}: Pick<LiveShow, 'status'>): readonly LiveShowStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canLiveShowBecome(
  { status }: Pick<LiveShow, 'status'>,
  next: LiveShowStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isLiveShowOpen({ status }: Pick<LiveShow, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Announced, and starting within a day. */
export function isLiveShowSoon(
  { status, startsAt }: Pick<LiveShow, 'status' | 'startsAt'>,
  now = new Date(),
): boolean {
  const wait = Date.parse(startsAt) - now.getTime();
  return status === 'scheduled' && wait > 0 && wait < 86_400_000;
}

export function liveShowProblem({
  minutes,
}: Pick<LiveShow, 'minutes'>): string | undefined {
  return minutes > 0 && minutes <= 240
    ? undefined
    : 'A show takes between a minute and four hours';
}
