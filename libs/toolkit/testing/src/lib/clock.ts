export interface FixedClock {
  /** A new `Date` each time, so nobody can change the clock by accident. */
  readonly now: () => Date;
  readonly advance: (by: {
    days?: number;
    hours?: number;
    minutes?: number;
    seconds?: number;
  }) => void;
}

/**
 * For code that is handed the time. It stands still until the test moves it.
 * Code that waits needs `vi.useFakeTimers()` instead.
 */
export function fixedClock(start = '2026-03-09T12:00:00Z'): FixedClock {
  let time = Date.parse(start);
  if (Number.isNaN(time)) throw new Error(`"${start}" isn't a time`);
  return {
    now: () => new Date(time),
    advance: ({ days = 0, hours = 0, minutes = 0, seconds = 0 }) => {
      time += (((days * 24 + hours) * 60 + minutes) * 60 + seconds) * 1000;
    },
  };
}
