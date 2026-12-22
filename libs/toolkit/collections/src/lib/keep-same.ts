/**
 * The next value, made of the parts of the previous one that didn't change. Data
 * that was sent or read again looks new everywhere; this way only what is
 * different does, and nothing else is drawn again. Plain data only.
 */
export function keepSame<T>(previous: unknown, next: T): T {
  if (Object.is(previous, next)) return next;
  if (Array.isArray(previous) && Array.isArray(next)) {
    const items = next.map((item, index) => keepSame(previous[index], item));
    return isAllSame(previous, items) ? (previous as T) : (items as T);
  }
  if (isRecord(previous) && isRecord(next)) {
    const entries = Object.entries(next).map(
      ([name, value]) => [name, keepSame(previous[name], value)] as const,
    );
    const isSame =
      entries.length === Object.keys(previous).length &&
      entries.every(
        ([name, value]) => name in previous && previous[name] === value,
      );
    return (isSame ? previous : Object.fromEntries(entries)) as T;
  }
  return next;
}

const isAllSame = (one: readonly unknown[], other: readonly unknown[]) =>
  one.length === other.length &&
  one.every((item, index) => item === other[index]);

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
