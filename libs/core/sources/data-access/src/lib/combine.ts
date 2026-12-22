import { ErrorReporter } from '@marketplace/core/errors/util';
import { withTimeout } from '@marketplace/core/sources/util';

/** What one source adds to an answer. */
export interface Part<T> {
  readonly source: string;
  readonly load: (signal: AbortSignal) => Promise<readonly T[]>;
  /** What it said last time, for when it doesn't answer now. */
  readonly lastKnown?: () => readonly T[] | undefined;
}

export interface CombineOptions {
  /** What is asked for, such as `listing`. Only for error reports. */
  readonly kind: string;
  /** In milliseconds, for each source. */
  readonly timeout?: number;
  readonly report?: ErrorReporter['report'];
}

export interface Combined<T> {
  /** In the order of the parts. */
  readonly items: readonly T[];
  /** Sources that didn't answer, so these items may be out of date. */
  readonly outdated: readonly string[];
  /** Sources that didn't answer and that nothing is known from. */
  readonly missing: readonly string[];
}

export const STANDARD_TIMEOUT = 2000;

/**
 * Asks several sources at once. One that is slow or broken doesn't take the
 * others with it, but the caller hears about it and can say so.
 */
export async function combine<T>(
  parts: readonly Part<T>[],
  { kind, timeout = STANDARD_TIMEOUT, report }: CombineOptions,
): Promise<Combined<T>> {
  const answers = await Promise.all(
    parts.map(async ({ source, load, lastKnown }) => {
      const what = `${kind} from ${source}`;
      try {
        const items = await withTimeout(load, timeout, what);
        return { source, items, status: 'fresh' };
      } catch (error) {
        report?.(error, what);
        const known = lastKnown?.();
        return {
          source,
          items: known ?? [],
          status: known ? 'outdated' : 'missing',
        };
      }
    }),
  );
  const withStatus = (wanted: string) =>
    answers
      .filter(({ status }) => status === wanted)
      .map(({ source }) => source);
  return {
    items: answers.flatMap(({ items }) => items),
    outdated: withStatus('outdated'),
    missing: withStatus('missing'),
  };
}
