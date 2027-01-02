import type { Records, Storage } from '@marketplace/toolkit/storage';
import type { KeptChange, KeptRow, Wanted } from './records-database';

/**
 * What one request has read from the database so far. `Storage` answers at
 * once and a database doesn't, so the records are read before anybody asks
 * for them, and whoever handles the request works on a copy.
 *
 * Nobody knows in advance what a request will ask for. An `Attempt` notes the
 * names that were not there. Then they are read, and the request is handled
 * again from the start.
 */
export class Snapshot {
  private readonly rows = new Map<string, Map<string, string>>();
  private readonly starts = new Set<string>();

  /** What was read for `wanted`. A name without rows is known to be empty then. */
  take({ names = [], startingWith = [] }: Wanted, rows: readonly KeptRow[]) {
    for (const start of startingWith) this.starts.add(start);
    for (const name of names) this.rowsOf(name);
    for (const { name, key, value } of rows) this.rowsOf(name).set(key, value);
  }

  /** A copy to work on. Nothing of it reaches the database by itself. */
  attempt(): Attempt {
    return new Attempt((name) => {
      const known = this.rows.get(name);
      if (known) return known;
      const isCovered = [...this.starts].some((start) =>
        name.startsWith(start),
      );
      return isCovered ? new Map<string, string>() : undefined;
    });
  }

  private rowsOf(name: string) {
    let rows = this.rows.get(name);
    if (!rows) this.rows.set(name, (rows = new Map()));
    return rows;
  }
}

/** Handles one request once. Whether it counts is decided afterwards. */
export class Attempt implements Storage {
  private readonly open = new Map<string, Map<string, unknown>>();
  private readonly missing = new Set<string>();
  private readonly written: KeptChange[] = [];

  constructor(
    private readonly read: (
      name: string,
    ) => ReadonlyMap<string, string> | undefined,
  ) {}

  /** Names that were asked for and not read yet. With one, the answer is worthless. */
  get missed(): readonly string[] {
    return [...this.missing];
  }

  /** What was written, in that order. */
  get changes(): readonly KeptChange[] {
    return this.written;
  }

  records<T>(name: string): Records<T> {
    const rows = () => this.rowsOf(name) as Map<string, T>;
    return {
      get: (key) => rows().get(key),
      set: (key, value) => {
        // Nobody has to know what was there to write something new.
        if (this.open.has(name) || this.read(name)) rows().set(key, value);
        this.note({ name, key, value: JSON.stringify(value) });
      },
      delete: (key) => {
        if (rows().delete(key)) this.note({ name, key, value: undefined });
      },
      entries: () => [...rows()],
    };
  }

  close(): void {
    // The database is not ours.
  }

  /** Only when somebody asks, so a name that nobody reads costs nothing. */
  private rowsOf(name: string) {
    let rows = this.open.get(name);
    if (!rows) {
      const kept = this.read(name);
      if (!kept) this.missing.add(name);
      rows = new Map(
        [...(kept ?? [])].map(([key, value]) => [key, JSON.parse(value)]),
      );
      this.open.set(name, rows);
    }
    return rows;
  }

  /** Twice the same key in a row is one change. */
  private note(change: KeptChange) {
    const last = this.written.at(-1);
    if (last?.name === change.name && last.key === change.key) {
      this.written.pop();
    }
    this.written.push(change);
  }
}
