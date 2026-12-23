import { AttributeDefinition } from '@marketplace/core/configuration/util';
import { RowColumn } from '@marketplace/core/forms/util';
import { linesIn } from '@marketplace/product/basics/util';
import { convert, isLength, numbersIn } from './lengths';

/** From and to, in centimeters. */
export interface Span {
  readonly from: number;
  readonly to: number;
}

/** One size: what it is called everywhere, and whom it is made for. */
export interface SizeRow {
  /** What the first column says, such as `42` or `M`. */
  readonly name: string;
  /** What stands in every column, as it was written. */
  readonly cells: Readonly<Record<string, string>>;
  readonly spans: Readonly<Record<string, Span>>;
}

/** Which size is what. Columns with a length in them say whom a size is for. */
export interface SizeChart {
  /** What a size is called: `EU`, `US`. The first one names the row. */
  readonly systems: readonly RowColumn[];
  /** What to measure: `chest`, `foot`. */
  readonly measures: readonly RowColumn[];
  readonly rows: readonly SizeRow[];
}

/**
 * The sizes a seller wrote down. Where they left it out, those that are usual
 * for this kind of thing count: the market writes them once in the settings of
 * the attribute, `standard: ['41 | 7.5 | 26', '42 | 8 | 26.5']`.
 */
export function chartOf(
  attribute: AttributeDefinition | undefined,
  value?: unknown,
): SizeChart | undefined {
  if (!attribute) return undefined;
  const own = linesIn(value, attribute);
  const { columns, lines } = own.lines.length
    ? own
    : linesIn(attribute.settings?.['standard'], attribute);
  const [first, ...others] = columns;
  const measures = others.filter(({ unit }) => isLength(unit));
  const named = lines.filter((line) => line[first.name]);
  if (!named.length || !others.length) return undefined;
  const spans = new Map(
    measures.map((column) => [
      column.name,
      spansOf(
        named.map((line) => line[column.name]),
        column.unit,
      ),
    ]),
  );
  return {
    systems: columns.filter((column) => !measures.includes(column)),
    measures,
    rows: named.map((cells, index) => ({
      name: cells[first.name],
      cells,
      spans: Object.fromEntries(
        measures.flatMap(({ name }) => {
          const span = spans.get(name)?.[index];
          return span ? [[name, span]] : [];
        }),
      ),
    })),
  };
}

function spansOf(
  cells: readonly string[],
  unit: string | undefined,
): readonly (Span | undefined)[] {
  let before: number | undefined;
  return cells.map((cell) => {
    const [from, to = from] = numbersIn(cell).map((one) =>
      convert(one, unit, 'cm'),
    );
    if (from === undefined) return undefined;
    // A single number is the largest it is made for. The one before ends there.
    const start = from === to ? (before ?? from * SMALLEST) : from;
    before = to;
    return { from: Math.min(start, to), to };
  });
}

/** How much smaller than its only number the smallest size still fits. */
const SMALLEST = 0.97;
