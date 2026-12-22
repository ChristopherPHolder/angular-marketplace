/** Rows by the names in the first line. An empty cell is nothing, and becomes `null`. */
export type TableRow = Readonly<Record<string, string | null>>;

/** Reads a table with semicolons. In quotes, a cell can hold those, line breaks, and quotes written twice. */
export function parseTable(text: string): readonly TableRow[] {
  const [names = [], ...rows] = cellsOf(text);
  return rows.map((row) =>
    Object.fromEntries(names.map((name, index) => [name, row[index] || null])),
  );
}

/** The other way around, for the stand-in. */
export function writeTable(rows: readonly TableRow[]): string {
  const names = Object.keys(rows[0] ?? {});
  const lines = rows.map((row) =>
    names.map((name) => quoted(row[name] ?? '')).join(';'),
  );
  return [names.join(';'), ...lines].join('\r\n');
}

const quoted = (cell: string) =>
  /[";\r\n]/.test(cell) ? `"${cell.replaceAll('"', '""')}"` : cell;

function cellsOf(text: string): readonly (readonly string[])[] {
  const rows: string[][] = [];
  let row: string[] = [];
  // Each match is one cell, and what ends it: a semicolon, a line or the file.
  for (const [, inQuotes, plain, end] of text.matchAll(
    /(?:"((?:[^"]|"")*)"|([^;\r\n]*))(;|\r?\n|$)/g,
  )) {
    row.push(inQuotes?.replaceAll('""', '"') ?? plain);
    if (end === ';') continue;
    // The end of the file matches once more, with nothing in it.
    if (row.some(Boolean)) rows.push(row);
    row = [];
  }
  return rows;
}
