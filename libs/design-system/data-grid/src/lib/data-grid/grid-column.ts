export interface GridOption {
  readonly value: string;
  readonly label: string;
}

/** A column, and what can be written in its cells. */
export interface GridColumn {
  /** Of the field in a row. */
  readonly name: string;
  readonly label: string;
  readonly type?: 'text' | 'number' | 'date' | 'yes-no' | 'choice';
  readonly options?: readonly GridOption[];
  /** In pixels, until somebody pulls at it. */
  readonly width?: number;
  readonly readonly?: boolean;
  readonly sortable?: boolean;
}

export type GridValue = string | number | boolean | null;

/** What somebody wrote in one cell. */
export interface GridChange<T> {
  readonly row: T;
  readonly column: string;
  readonly value: GridValue;
}

/** What a cell says as plain text, the way it is copied and edited. */
export function textOf(value: unknown, column: GridColumn): string {
  if (value === null || value === undefined) return '';
  const option = column.options?.find((one) => one.value === value);
  return option?.label ?? String(value);
}

const YES = ['true', 'yes', 'x', '1', '✓'];

/** What a text means in this column. Nothing when it means nothing there. */
export function readCell(
  text: string,
  { type = 'text', options = [] }: GridColumn,
): { readonly value: GridValue } | undefined {
  const words = text.trim();
  if (type === 'yes-no') return { value: YES.includes(words.toLowerCase()) };
  if (!words) return { value: type === 'text' ? '' : null };
  switch (type) {
    case 'number':
      return readNumber(words);
    case 'date':
      return Number.isNaN(Date.parse(words)) ? undefined : { value: words };
    case 'choice': {
      const same = (one: string) => one.toLowerCase() === words.toLowerCase();
      const found = options.find(
        ({ value, label }) => same(value) || same(label),
      );
      return found && { value: found.value };
    }
    case 'text':
      return { value: text };
  }
}

/** `1,250.50`, `1.250,50` and `1 250` are how people around the world write it. */
function readNumber(words: string): { readonly value: number } | undefined {
  const plain = words.replace(/[\s'’]/g, '');
  const point = Math.max(plain.lastIndexOf('.'), plain.lastIndexOf(','));
  const after = plain.length - point - 1;
  const marks = plain.replace(/[^.,]/g, '');
  // One mark with three digits behind it can only be for thousands: 1,250.
  const isDecimal =
    point >= 0 &&
    (new Set(marks).size === 2 || (marks.length === 1 && after !== 3));
  const digits = isDecimal
    ? `${plain.slice(0, point).replace(/[.,]/g, '')}.${plain.slice(point + 1)}`
    : marks.length === 1 && marks === '.'
      ? plain
      : plain.replace(/[.,]/g, '');
  const value = Number(digits);
  return digits && Number.isFinite(value) ? { value } : undefined;
}
