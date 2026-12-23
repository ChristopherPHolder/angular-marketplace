import { groupBy } from '@marketplace/toolkit/collections';
import { WEEK_DAYS, WeekMoment } from './a-week-here-options';

export interface WeekDay {
  readonly name: WeekMoment['day'];
  readonly moments: readonly (WeekMoment & {
    /** In hours after the earliest beginning of the week. */
    readonly after: number;
    readonly hours: number;
  })[];
}

export interface Week {
  readonly person: string;
  readonly role?: string;
  readonly days: readonly WeekDay[];
  /** From the earliest beginning to the latest end. */
  readonly length: number;
  /** Every full hour in between, such as `09:00`. */
  readonly clock: readonly string[];
  /** Without what isn't work. */
  readonly working: number;
  readonly together: number;
}

/** What each person does, day by day, and where it goes on the clock. */
export function weeksOf(moments: readonly WeekMoment[]): readonly Week[] {
  return [...groupBy(moments, ({ person }) => person)].map(([person, all]) => {
    const start = Math.floor(Math.min(...all.map(({ from }) => hourOf(from))));
    const end = Math.ceil(Math.max(...all.map(({ to }) => hourOf(to))));
    const timed = all.map((moment) => ({
      ...moment,
      after: hourOf(moment.from) - start,
      hours: hourOf(moment.to) - hourOf(moment.from),
    }));
    const sum = (some: typeof timed) =>
      some.reduce((total, { hours }) => total + hours, 0);
    return {
      person,
      role: all.find(({ role }) => role)?.role,
      days: WEEK_DAYS.map((name) => ({
        name,
        moments: timed
          .filter(({ day }) => day === name)
          .sort((one, other) => one.after - other.after),
      })).filter(({ moments: some }) => some.length),
      length: end - start,
      clock: Array.from(
        { length: end - start },
        (_, hour) => `${String(start + hour).padStart(2, '0')}:00`,
      ),
      working: sum(timed.filter(({ kind }) => kind !== 'free')),
      together: sum(timed.filter(({ kind }) => kind === 'together')),
    };
  });
}

/** `09:30` is nine and a half. */
function hourOf(time: string): number {
  const [hours, minutes = 0] = time.split(':').map(Number);
  return hours + minutes / 60;
}
