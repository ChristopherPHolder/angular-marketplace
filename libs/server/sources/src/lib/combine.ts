import { Duration, Effect } from 'effect';
import type { SourceError } from '@marketplace/core/sources/util';

/** What one source adds to an answer. */
export interface Part<T> {
  readonly source: string;
  readonly load: Effect.Effect<readonly T[], SourceError>;
  /** What it said last time, for when it doesn't answer now. */
  readonly lastKnown?: () => readonly T[] | undefined;
}

export interface CombineOptions {
  /** What is asked for, such as `listing`. Only for the log. */
  readonly kind: string;
  /** For each source. */
  readonly timeout?: Duration.Input;
}

export interface Combined<T> {
  /** In the order of the parts. */
  readonly items: readonly T[];
  /** Sources that didn't answer, so these items may be out of date. */
  readonly outdated: readonly string[];
  /** Sources that didn't answer and that nothing is known from. */
  readonly missing: readonly string[];
}

export const STANDARD_TIMEOUT = Duration.seconds(2);

/**
 * Asks several sources at once. One that is slow or broken doesn't take the
 * others with it, but the caller hears about it and can say so.
 */
export const combine = Effect.fnUntraced(function* <T>(
  parts: readonly Part<T>[],
  { kind, timeout = STANDARD_TIMEOUT }: CombineOptions,
) {
  const answers = yield* Effect.forEach(
    parts,
    ({ source, load, lastKnown }) =>
      load.pipe(
        Effect.map((items) => ({ source, items, status: 'fresh' })),
        Effect.timeout(timeout),
        // Also what a source should never do, such as throwing.
        Effect.catchCause((cause) =>
          Effect.gen(function* () {
            yield* Effect.logWarning(`No ${kind} from ${source}`, cause);
            const known = lastKnown?.();
            const status = known ? 'outdated' : 'missing';
            return { source, items: known ?? [], status };
          }),
        ),
        Effect.withSpan('Sources.ask', { attributes: { kind, source } }),
      ),
    { concurrency: 'unbounded' },
  );
  const withStatus = (wanted: string) =>
    answers
      .filter(({ status }) => status === wanted)
      .map(({ source }) => source);
  return {
    items: answers.flatMap(({ items }) => items),
    outdated: withStatus('outdated'),
    missing: withStatus('missing'),
  } satisfies Combined<T> as Combined<T>;
});
