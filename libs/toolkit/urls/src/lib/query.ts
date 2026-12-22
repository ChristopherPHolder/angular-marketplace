type QueryValue = string | number | boolean | null | undefined;

/** What to put in an address. A list repeats its name: `color=red&color=blue`. */
export type QueryInput = Readonly<
  Record<string, QueryValue | readonly QueryValue[]>
>;

/**
 * Without a question mark. Leaves out what is empty, and sorts by name so the
 * same filters always give the same address, which caches rely on.
 */
export function buildQuery(input: QueryInput): string {
  const query = new URLSearchParams();
  for (const name of Object.keys(input).sort()) {
    for (const value of [input[name]].flat() as QueryValue[]) {
      if (value !== undefined && value !== null && value !== '') {
        query.append(name, String(value));
      }
    }
  }
  return query.toString();
}

/** Always lists, because anyone can repeat a name in an address. */
export function parseQuery(query: string): Record<string, string[]> {
  // Without a prototype, so `__proto__` in an address is a name like any other.
  const result: Record<string, string[]> = Object.create(null);
  for (const [name, value] of new URLSearchParams(query)) {
    (result[name] ??= []).push(value);
  }
  return result;
}

/** Adds to an address, or replaces what has the same name. Empty values remove it. */
export function withQuery(url: string, changes: QueryInput): string {
  const [, path, query = '', hash = ''] =
    /^([^?#]*)(?:\?([^#]*))?(#.*)?$/s.exec(url) ?? [];
  const merged = buildQuery({ ...parseQuery(query), ...changes });
  return `${path}${merged && `?${merged}`}${hash}`;
}
