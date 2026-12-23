/**
 * Named lists of values that somebody keeps: in memory, or in a file or a
 * database. Values have to survive `JSON.stringify`.
 *
 * Only for one server at a time. Whoever reads keeps what it read, so two
 * servers on the same data would not see each other's changes.
 */
export interface Storage {
  records<T>(name: string): Records<T>;
  close(): void;
}

export interface Records<T> {
  get(key: string): T | undefined;
  /** A new key goes to the end. A known one stays where it is. */
  set(key: string, value: T): void;
  delete(key: string): void;
  /** In the order they were first set. */
  entries(): readonly (readonly [string, T])[];
}

/** Forgets everything when the process ends. What tests and the demo use. */
export function memoryStorage(): Storage {
  const all = new Map<string, Map<string, unknown>>();
  return {
    records<T>(name: string): Records<T> {
      let rows = all.get(name) as Map<string, T> | undefined;
      if (!rows) all.set(name, (rows = new Map<string, unknown>() as never));
      const kept = rows as Map<string, T>;
      return {
        get: (key) => kept.get(key),
        set: (key, value) => void kept.set(key, value),
        delete: (key) => void kept.delete(key),
        entries: () => [...kept],
      };
    },
    close: () => undefined,
  };
}
