import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname } from 'node:path';
import type { DatabaseSync } from 'node:sqlite';
import { Records, Storage } from '@marketplace/toolkit/storage';

/**
 * Keeps everything in one SQLite file, with what comes with Node: no service to
 * run and nothing to install. Every write is on disk before the answer goes out.
 * See the limits of `Storage`.
 */
export function sqliteStorage(file: string): Storage {
  // Loaded only when asked for, so that Node without it can still run the demo.
  const { DatabaseSync: Database } = createRequire(import.meta.url)(
    'node:sqlite',
  ) as { DatabaseSync: typeof DatabaseSync };
  if (file !== ':memory:') mkdirSync(dirname(file), { recursive: true });
  const database = new Database(file);
  database.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS records (
      name TEXT NOT NULL,
      key TEXT NOT NULL,
      value TEXT NOT NULL,
      PRIMARY KEY (name, key)
    );
  `);
  const read = database.prepare(
    'SELECT value FROM records WHERE name = ? AND key = ?',
  );
  const write = database.prepare(
    `INSERT INTO records (name, key, value) VALUES (?, ?, ?)
     ON CONFLICT (name, key) DO UPDATE SET value = excluded.value`,
  );
  const remove = database.prepare(
    'DELETE FROM records WHERE name = ? AND key = ?',
  );
  // An update keeps its row, so this is the order in which keys first came.
  const list = database.prepare(
    'SELECT key, value FROM records WHERE name = ? ORDER BY rowid',
  );
  return {
    records<T>(name: string): Records<T> {
      return {
        get(key) {
          const row = read.get(name, key) as { value: string } | undefined;
          return row && (JSON.parse(row.value) as T);
        },
        set: (key, value) => void write.run(name, key, JSON.stringify(value)),
        delete: (key) => void remove.run(name, key),
        entries: () =>
          (list.all(name) as { key: string; value: string }[]).map(
            ({ key, value }) => [key, JSON.parse(value) as T] as const,
          ),
      };
    },
    close: () => database.close(),
  };
}
