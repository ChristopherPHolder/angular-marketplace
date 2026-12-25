import type { LiveShow } from './live-show';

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
