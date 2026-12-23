/** When something starts by itself, in the time of one place. */
export interface Schedule {
  readonly every: 'hour' | 'day' | 'week' | 'month';
  /** Every second week is 2. */
  readonly interval: number;
  /** Such as `08:30`. For every hour, only the minutes count. */
  readonly at: string;
  /** For every week: 1 is Monday, 7 is Sunday. */
  readonly days: readonly number[];
  /** For every month. A day the month doesn't have is its last one. */
  readonly dayOfMonth: number;
  /** What to do when it falls on a weekend. */
  readonly weekend: 'run' | 'skip' | 'monday';
  /** Such as `Europe/Vienna`. */
  readonly timeZone: string;
  /** A day such as `2026-03-09`, from which weeks and months are counted. */
  readonly from: string;
}

const EVERY: readonly string[] = ['hour', 'day', 'week', 'month'];

/** Reads the settings of a workflow that starts by itself, and fills in what is missing. */
export function readSchedule(
  settings: Readonly<Record<string, unknown>>,
  timeZone = 'UTC',
): Schedule {
  const { every, interval, at, days, dayOfMonth, weekend, from } = settings;
  const zone = settings['timeZone'];
  const inRange = (value: unknown, most: number) =>
    Math.min(most, Math.max(1, Math.round(Number(value)) || 1));
  const known = (Array.isArray(days) ? days : []).filter(
    (day): day is number => Number.isInteger(day) && day >= 1 && day <= 7,
  );
  return {
    every: EVERY.includes(String(every)) ? (every as Schedule['every']) : 'day',
    interval: inRange(interval, 52),
    at: /^([01]\d|2[0-3]):[0-5]\d$/.test(String(at)) ? String(at) : '08:00',
    days: [...new Set(known.length ? known : [1])].sort(),
    dayOfMonth: inRange(dayOfMonth, 31),
    weekend: weekend === 'skip' || weekend === 'monday' ? weekend : 'run',
    timeZone: isTimeZone(zone) ? zone : timeZone,
    from: /^\d{4}-\d{2}-\d{2}$/.test(String(from))
      ? String(from)
      : '2024-01-01',
  };
}

function isTimeZone(zone: unknown): zone is string {
  if (typeof zone !== 'string' || !zone) return false;
  try {
    new Intl.DateTimeFormat('en', { timeZone: zone });
    return true;
  } catch {
    return false;
  }
}
