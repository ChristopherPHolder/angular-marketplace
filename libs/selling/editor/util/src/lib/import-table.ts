/** A table somebody brought along, as plain text in every cell. */
export interface ImportTable {
  readonly columns: readonly string[];
  readonly rows: readonly (readonly string[])[];
}

export const MOST_ROWS = 2000;

const SIGNS = [';', '\t', ',', '|'] as const;

/** Which sign separates the cells: the one the first line has most of. */
function separatorOf(text: string): string {
  const [line = ''] = text.split(/\r?\n/, 1);
  const outside = line.replace(/"[^"]*"/g, '');
  const counts = SIGNS.map((sign) => outside.split(sign).length);
  return SIGNS[counts.indexOf(Math.max(...counts))];
}

/**
 * Reads what a spreadsheet saves or copies. Cells in quotes may have the
 * separator, line breaks and `""` for a quote in them.
 */
export function readTable(file: string): ImportTable {
  const text = file.replace(/^\uFEFF/, '');
  const separator = separatorOf(text);
  const rows: string[][] = [[]];
  let cell = '';
  let isQuoted = false;

  for (let at = 0; at < text.length; at++) {
    const sign = text[at];
    if (isQuoted) {
      if (sign !== '"') cell += sign;
      else if (text[at + 1] === '"') {
        cell += '"';
        at++;
      } else isQuoted = false;
    } else if (sign === '"' && !cell.trim()) {
      cell = '';
      isQuoted = true;
    } else if (sign === separator) {
      rows[rows.length - 1].push(cell.trim());
      cell = '';
    } else if (sign === '\n') {
      rows[rows.length - 1].push(cell.trim());
      cell = '';
      rows.push([]);
    } else if (sign !== '\r') cell += sign;
  }
  rows[rows.length - 1].push(cell.trim());

  const [columns = [], ...others] = rows.filter((row) => row.some(Boolean));
  return {
    columns: columns.map((name, index) => name || `${index + 1}`),
    rows: others
      .slice(0, MOST_ROWS)
      .map((row) => columns.map((_, index) => row[index] ?? '')),
  };
}

/** `1.299,00`, `1,299.00` and `€ 12` are all prices. */
export function readAmount(text: string): number | undefined {
  const digits = text.replace(/[^\d.,-]/g, '');
  if (!/\d/.test(digits)) return undefined;
  const last = Math.max(digits.lastIndexOf(','), digits.lastIndexOf('.'));
  const decimals = digits.length - last - 1;
  const hasCents = last >= 0 && decimals > 0 && decimals < 3;
  const whole = (hasCents ? digits.slice(0, last) : digits).replace(
    /[.,]/g,
    '',
  );
  const amount = Number(
    hasCents ? `${whole}.${digits.slice(last + 1)}` : whole,
  );
  return Number.isFinite(amount) ? amount : undefined;
}
