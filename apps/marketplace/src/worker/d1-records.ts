import type { KeptRow, RecordsDatabase } from '@marketplace/server/storage';
import type { Database, Statement } from './bindings';

/** D1 takes a hundred values with one statement. */
const NAMES_AT_ONCE = 90;
/** Sorts after every letter a name can have. */
const LAST = '\uffff';

const TABLE = `CREATE TABLE IF NOT EXISTS records (
  name TEXT NOT NULL,
  key TEXT NOT NULL,
  value TEXT NOT NULL,
  PRIMARY KEY (name, key)
)`;
// An update keeps its row, so this is the order in which keys first came.
const ROWS = 'SELECT name, key, value FROM records WHERE';
const IN_ORDER = 'ORDER BY rowid';

/**
 * The records of the server in D1: the same table as in a file of SQLite. One
 * batch to read what a request needs, and one for what it wrote.
 */
export function d1Records(database: Database): RecordsDatabase {
  // The first batch of a Worker makes the table, so a new database just works.
  let hasTable = false;
  const run = async (statements: readonly Statement[]) => {
    const all = hasTable
      ? statements
      : [database.prepare(TABLE), ...statements];
    const answers = await database.batch<KeptRow>(all);
    const own = hasTable ? answers : answers.slice(1);
    hasTable = true;
    return own;
  };
  return {
    read: async ({ names = [], startingWith = [] }) => {
      const statements = startingWith.map((start) =>
        database
          .prepare(`${ROWS} name >= ? AND name < ? ${IN_ORDER}`)
          .bind(start, start + LAST),
      );
      for (let at = 0; at < names.length; at += NAMES_AT_ONCE) {
        const some = names.slice(at, at + NAMES_AT_ONCE);
        statements.push(
          database
            .prepare(
              `${ROWS} name IN (${some.map(() => '?').join(', ')}) ${IN_ORDER}`,
            )
            .bind(...some),
        );
      }
      if (!statements.length) return [];
      return (await run(statements)).flatMap(({ results }) => results);
    },
    write: async (changes) => {
      await run(
        changes.map(({ name, key, value }) =>
          value === undefined
            ? database
                .prepare('DELETE FROM records WHERE name = ? AND key = ?')
                .bind(name, key)
            : database
                .prepare(
                  `INSERT INTO records (name, key, value) VALUES (?, ?, ?)
                   ON CONFLICT (name, key) DO UPDATE SET value = excluded.value`,
                )
                .bind(name, key, value),
        ),
      );
    },
  };
}
