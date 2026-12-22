/** Cells as spreadsheets exchange them: tabs between them, a line for each row. */
export function toClipboard(rows: readonly (readonly string[])[]): string {
  return rows.map((cells) => cells.map(quoted).join('\t')).join('\n');
}

/** Reads what was copied here or in a spreadsheet. */
export function fromClipboard(text: string): readonly (readonly string[])[] {
  const rows: string[][] = [[]];
  // A cell in quotes can have tabs and lines of its own, and "" for a quote.
  const cells = /(?:"((?:[^"]|"")*)"|([^\t\n\r]*))(\t|\r?\n|$)/g;
  for (const [all, inQuotes, plain, end] of text.matchAll(cells)) {
    if (!all && rows.at(-1)?.length === 0) break;
    rows.at(-1)?.push(inQuotes?.replaceAll('""', '"') ?? plain);
    if (end === '') break;
    if (end !== '\t') rows.push([]);
  }
  return rows.filter((row) => row.length);
}

const quoted = (cell: string) =>
  /["\t\n\r]/.test(cell) ? `"${cell.replaceAll('"', '""')}"` : cell;
