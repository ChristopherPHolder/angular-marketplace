import { Clock, Duration, Effect } from 'effect';

/**
 * Lets time pass at once whenever somebody waits, and tells how long that would
 * have been. Easier than a `TestClock` where answers come from a `fetch`: nobody
 * has to know when the waiting begins.
 *
 * @param start what time it is at first. The same as for `fixedClock()`
 */
export const withoutWaiting = <A, E, R>(
  work: Effect.Effect<A, E, R>,
  start = '2026-03-09T12:00:00Z',
): Effect.Effect<
  { readonly answer: A; readonly waits: readonly number[] },
  E,
  R
> =>
  Effect.suspend(() => {
    const waits: number[] = [];
    let time = Date.parse(start);
    const nanos = () => BigInt(time) * 1_000_000n;
    const clock: Clock.Clock = {
      currentTimeMillisUnsafe: () => time,
      currentTimeMillis: Effect.sync(() => time),
      currentTimeNanosUnsafe: nanos,
      currentTimeNanos: Effect.sync(nanos),
      monotonicTimeNanosUnsafe: nanos,
      monotonicTimeNanos: Effect.sync(nanos),
      sleep: (duration) =>
        Effect.sync(() => {
          const wait = Duration.toMillis(duration);
          waits.push(wait);
          time += wait;
        }),
    };
    return work.pipe(
      Effect.map((answer) => ({ answer, waits })),
      Effect.provideService(Clock.Clock, clock),
    );
  });
