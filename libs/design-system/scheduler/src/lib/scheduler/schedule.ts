/** Where something can be, such as a room, a person, a vehicle or a day. */
export interface SchedulerColumn {
  readonly id: string;
  readonly label: string;
  readonly note?: string;
}

/** Minutes since midnight. After 1440 it is the next day. */
export interface SchedulerTime {
  readonly column: string;
  readonly start: number;
  readonly end: number;
}

export type SchedulerTone =
  | 'neutral'
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger';

export interface SchedulerEntry extends SchedulerTime {
  readonly id: string;
  readonly label: string;
  readonly tone?: SchedulerTone;
  /** Can be opened, but stays where it is. */
  readonly locked?: boolean;
}

/** An entry, and which part of the width of its column it gets. */
export interface Lane<T> {
  readonly entry: T;
  /** Counts from zero. */
  readonly lane: number;
  readonly lanes: number;
}

/**
 * Puts what happens at the same time side by side. Entries share the width only
 * with those they overlap with, also through another one.
 */
export function lanesOf<T extends SchedulerTime>(
  entries: readonly T[],
): readonly Lane<T>[] {
  const inOrder = entries.toSorted(
    (a, b) => a.start - b.start || b.end - a.end,
  );
  const placed: Lane<T>[] = [];
  let group: { entry: T; lane: number }[] = [];
  let free: number[] = [];
  const close = () => {
    placed.push(...group.map((one) => ({ ...one, lanes: free.length })));
    group = [];
    free = [];
  };
  for (const entry of inOrder) {
    if (free.every((end) => end <= entry.start)) close();
    const open = free.findIndex((end) => end <= entry.start);
    const lane = open < 0 ? free.length : open;
    free[lane] = entry.end;
    group.push({ entry, lane });
  }
  close();
  return placed;
}

/** What the day of a scheduler allows. */
export interface Day {
  readonly from: number;
  readonly to: number;
  readonly step: number;
}

/** Another start and the same length, in steps and within the day. */
export function moveTo(
  { column, start, end }: SchedulerTime,
  { from, to, step }: Day,
  wanted: number,
): SchedulerTime {
  const length = end - start;
  const next = clamp(toStep(wanted, step), from, Math.max(from, to - length));
  return { column, start: next, end: next + length };
}

/** Another end, but never shorter than one step. */
export function endAt(
  time: SchedulerTime,
  { to, step }: Day,
  wanted: number,
): SchedulerTime {
  const { column, start } = time;
  return {
    column,
    start,
    end: clamp(toStep(wanted, step), start + step, Math.max(to, start + step)),
  };
}

/** `570` is `09:30`, and `1500` is one in the night. */
export function clockTime(minutes: number): string {
  const inDay = ((minutes % 1440) + 1440) % 1440;
  const two = (value: number) => String(value).padStart(2, '0');
  return `${two(Math.floor(inDay / 60))}:${two(inDay % 60)}`;
}

const toStep = (value: number, step: number) => Math.round(value / step) * step;
const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));
