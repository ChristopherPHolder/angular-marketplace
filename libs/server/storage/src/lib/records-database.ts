/** One value as a database has it: `value` is JSON. */
export interface KeptRow {
  readonly name: string;
  readonly key: string;
  readonly value: string;
}

/** A value to write, or a key to remove when there is none. */
export interface KeptChange {
  readonly name: string;
  readonly key: string;
  readonly value: string | undefined;
}

/** Which records somebody wants to have before they are asked for. */
export interface Wanted {
  /** Everything under exactly these names. */
  readonly names?: readonly string[];
  /** Everything under every name that starts like this, such as `boats/`. */
  readonly startingWith?: readonly string[];
}

/**
 * What a database has to do, so that a server which remembers nothing can
 * keep its data there: one table of `name`, `key` and `value`.
 */
export interface RecordsDatabase {
  /** In the order the keys were first written. */
  read(wanted: Wanted): Promise<readonly KeptRow[]>;
  /** In this order, and all of them or none. A key that is there keeps its place. */
  write(changes: readonly KeptChange[]): Promise<void>;
}

/** Forgets everything when the process ends. For tests. */
export function memoryDatabase(): RecordsDatabase & {
  /** How often somebody read, to see that nobody reads more than needed. */
  readonly reads: () => number;
} {
  const rows = new Map<string, Map<string, string>>();
  let reads = 0;
  return {
    reads: () => reads,
    read: async ({ names = [], startingWith = [] }) => {
      reads++;
      return [...rows]
        .filter(
          ([name]) =>
            names.includes(name) ||
            startingWith.some((start) => name.startsWith(start)),
        )
        .flatMap(([name, kept]) =>
          [...kept].map(([key, value]) => ({ name, key, value })),
        );
    },
    write: async (changes) => {
      for (const { name, key, value } of changes) {
        let kept = rows.get(name);
        if (!kept) rows.set(name, (kept = new Map()));
        if (value === undefined) kept.delete(key);
        else kept.set(key, value);
      }
    },
  };
}
