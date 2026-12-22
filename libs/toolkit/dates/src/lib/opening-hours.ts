/** One stretch of time in which something is open, every week. */
export interface OpeningHours {
  /** From 1 for Monday to 7 for Sunday. */
  readonly weekday: number;
  /** Such as `09:30`, on the clock of the place itself. */
  readonly opens: string;
  /** Not after `opens` means it closes the next day: a bar from 18:00 to 02:00. */
  readonly closes: string;
}

const MINUTES_PER_DAY = 1440;
const MINUTES_PER_WEEK = 7 * MINUTES_PER_DAY;

export function isOpenAt(
  hours: readonly OpeningHours[],
  moment: Date,
  timeZone: string,
): boolean {
  const now = minuteOfWeek(moment, timeZone);
  return hours.some((entry) => {
    const { start, length } = stretchOf(entry);
    return minutesUntil(now, start) < length;
  });
}

/** What opens next, to say "opens on Monday at 9". Skips what is open now. */
export function nextOpening(
  hours: readonly OpeningHours[],
  moment: Date,
  timeZone: string,
): OpeningHours | undefined {
  const now = minuteOfWeek(moment, timeZone);
  const wait = (entry: OpeningHours) =>
    minutesUntil(stretchOf(entry).start, now) || MINUTES_PER_WEEK;
  return [...hours].sort((one, other) => wait(one) - wait(other))[0];
}

/** Whether two entries are open at the same time, which is usually a typing mistake. */
export function openingHoursOverlap(
  one: OpeningHours,
  other: OpeningHours,
): boolean {
  const first = stretchOf(one);
  const second = stretchOf(other);
  return (
    minutesUntil(first.start, second.start) < second.length ||
    minutesUntil(second.start, first.start) < first.length
  );
}

/** Minutes from `from` to `to`, going around the end of the week when needed. */
function minutesUntil(to: number, from: number): number {
  return (to - from + MINUTES_PER_WEEK) % MINUTES_PER_WEEK;
}

function stretchOf({ weekday, opens, closes }: OpeningHours) {
  const start = minuteOfDay(opens);
  const end = minuteOfDay(closes);
  return {
    start: (weekday - 1) * MINUTES_PER_DAY + start,
    length: end > start ? end - start : end - start + MINUTES_PER_DAY,
  };
}

function minuteOfDay(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

function minuteOfWeek(moment: Date, timeZone: string): number {
  const parts = new Intl.DateTimeFormat('en', {
    timeZone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(moment);
  const part = (type: string) =>
    parts.find((candidate) => candidate.type === type)?.value ?? '';
  const weekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(
    part('weekday'),
  );
  return (
    weekday * MINUTES_PER_DAY + minuteOfDay(`${part('hour')}:${part('minute')}`)
  );
}
