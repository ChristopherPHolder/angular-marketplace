import { Day, addDays, toDay, weekdayOf } from '@marketplace/toolkit/dates';

/** When the company shows people around. */
export interface DemoHours {
  /** Such as `09:00`, on the clock of the company. */
  readonly opens: string;
  readonly closes: string;
  /** How long one of them takes. */
  readonly minutes: number;
  /** How many working days people can choose from. */
  readonly days: number;
  /** Nobody can come sooner than in so many hours. */
  readonly notice: number;
}

export interface DemoDay {
  readonly day: Day;
  /** When it can begin. */
  readonly times: readonly string[];
}

const HOUR = 3_600_000;
const SATURDAY = 6;

/** The next working days and what can begin on them. Days without a time are left out. */
export function demoDays(hours: DemoHours, now: Date): readonly DemoDay[] {
  const earliest = now.getTime() + hours.notice * HOUR;
  const found: DemoDay[] = [];
  // A day at a time, for as long as three months: then something is wrong with the hours.
  for (let ahead = 0; ahead < 90 && found.length < hours.days; ahead++) {
    const day = addDays(toDay(now), ahead);
    if (weekdayOf(day) >= SATURDAY) continue;
    const times = timesOn(day, hours).filter(
      (time) => Date.parse(time) >= earliest,
    );
    if (times.length) found.push({ day, times });
  }
  return found;
}

/** Only what ends before the doors close. */
function timesOn(
  day: Day,
  { opens, closes, minutes }: DemoHours,
): readonly string[] {
  const start = Date.parse(`${day}T${opens}:00Z`);
  const end = Date.parse(`${day}T${closes}:00Z`);
  const length = Math.max(5, minutes) * 60_000;
  const count = Math.max(0, Math.floor((end - start) / length));
  return Array.from({ length: count }, (_, index) =>
    new Date(start + index * length).toISOString(),
  );
}
