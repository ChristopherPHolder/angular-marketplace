import { AttributeDefinition } from '@marketplace/core/configuration/util';
import { Lines, findLines } from '@marketplace/product/basics/util';

/** Everything a seller wrote down about one side of a listing. */
export interface RecordTable extends Lines {
  readonly name: string;
  readonly label: string;
}

/** In the order the market asks for them, without those nobody filled in. */
export function recordTables(
  fields: readonly AttributeDefinition[],
  linesOf: (name: string) => Lines,
): readonly RecordTable[] {
  return fields
    .filter(({ type }) => type === 'table')
    .map(({ name, label }) => ({ name, label, ...linesOf(name) }))
    .filter(({ lines }) => lines.length > 0);
}

/** Every year something happened in, the latest first. */
export function yearsIn(tables: readonly RecordTable[]): readonly string[] {
  const years = tables.flatMap(({ columns, lines }) =>
    columns
      .filter(({ type }) => type === 'date')
      .flatMap(({ name }) => lines.map((line) => yearOf(line[name]))),
  );
  return [...new Set(years)].filter(Boolean).sort().reverse();
}

/**
 * Only the lines with these words, and of that year. A table without days has
 * nothing to say about a year, so it is left out then.
 */
export function narrowTables(
  tables: readonly RecordTable[],
  { words, year }: { readonly words: string; readonly year: string },
): readonly RecordTable[] {
  return tables
    .map((table) => {
      const days = table.columns.filter(({ type }) => type === 'date');
      const ofYear = table.lines.filter(
        (line) => !year || days.some(({ name }) => yearOf(line[name]) === year),
      );
      return { ...table, lines: findLines(ofYear, words) };
    })
    .filter(({ lines }) => lines.length > 0);
}

const yearOf = (day: string | undefined): string =>
  /^\d{4}(?=$|-)/.exec(day ?? '')?.[0] ?? '';
