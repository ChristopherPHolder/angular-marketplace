import { Clock, Duration, Effect } from 'effect';
import { KeptData } from '@marketplace/server/storage';
import { TooMany } from './refusals';

/** Counts what goes wrong per key, such as an email address, within a period. */
export interface RateLimiter {
  readonly isBlocked: (key: string) => Effect.Effect<boolean>;
  readonly count: (key: string) => Effect.Effect<void>;
  readonly clear: (key: string) => Effect.Effect<void>;
  /** Fails once there were too many of them. */
  readonly check: (key: string) => Effect.Effect<void, TooMany>;
}

/**
 * Counts are kept, so whoever tries again gets no new start from a server that
 * began a moment ago.
 *
 * @param what is counted, such as `letters`. Two with the same name count together.
 */
export const makeRateLimiter = ({
  what,
  most,
  period,
}: {
  readonly what: string;
  readonly most: number;
  readonly period: Duration.Input;
}): Effect.Effect<RateLimiter, never, KeptData> =>
  Effect.map(KeptData, (kept) => {
    const counts = kept.records<{ count: number; until: number }>(
      `attempts/${what}`,
    );
    const current = (key: string, now: number) => {
      const found = counts.get(key);
      return found && found.until > now ? found : undefined;
    };
    const isBlocked = (key: string) =>
      Effect.map(
        Clock.currentTimeMillis,
        (now) => (current(key, now)?.count ?? 0) >= most,
      );
    return {
      isBlocked,
      count: (key) =>
        Effect.map(Clock.currentTimeMillis, (now) => {
          for (const [old, { until }] of counts.entries()) {
            if (until <= now) counts.delete(old);
          }
          const { count = 0, until = now + Duration.toMillis(period) } =
            current(key, now) ?? {};
          counts.set(key, { count: count + 1, until });
        }),
      clear: (key) => Effect.sync(() => counts.delete(key)),
      check: Effect.fnUntraced(function* (key) {
        if (yield* isBlocked(key)) {
          return yield* new TooMany({
            message: 'Too many attempts. Try again later',
          });
        }
      }),
    };
  });
