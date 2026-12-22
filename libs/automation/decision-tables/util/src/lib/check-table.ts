import type { Phrase } from '@marketplace/core/localization/util';
import type { DecisionTable, TableRow } from './decision-table';
import { Box, TableSpace, overlapOf, without } from './table-space';

export interface TableProblem extends Phrase {
  readonly kind: 'incomplete' | 'gap' | 'overlap' | 'never';
  /** An error keeps it from being published. */
  readonly level: 'error' | 'hint';
  /** The lines it is about. */
  readonly rowIds: readonly string[];
  /** Of a gap or an overlap: when it happens, as the cells of a line. */
  readonly when?: TableRow['when'];
}

/** Beyond that, somebody first has to correct what was found. */
const MOST_PROBLEMS = 20;
/** Every column can cut each piece again. Nobody waits for more than this. */
const MOST_BOXES = 2_000;

/** What is missing in a table, contradicts itself or never applies. */
export function checkTable(table: DecisionTable): readonly TableProblem[] {
  const incomplete = findIncomplete(table);
  if (incomplete.some(({ level }) => level === 'error')) return incomplete;
  return [...incomplete, ...findOverlaps(table), ...findGaps(table)].slice(
    0,
    MOST_PROBLEMS,
  );
}

export function isTableReady(problems: readonly TableProblem[]): boolean {
  return !problems.some(({ level }) => level === 'error');
}

/** What nobody thought of: values for which the table says nothing. */
export function findGaps(table: DecisionTable): readonly TableProblem[] {
  const space = new TableSpace(table);
  const texts = table.inputs.filter(({ type }) => type === 'text');
  let left: readonly Box[] = [space.whole];
  for (const row of table.rows) {
    // A line for one certain text leaves all the others.
    if (texts.some(({ name }) => row.when[name])) continue;
    const box = space.boxOf(row);
    left = left.flatMap((one) => without(one, box));
    if (left.length > MOST_BOXES) break;
  }
  return left
    .slice(0, MOST_PROBLEMS)
    .flatMap((box) => space.cellsOf(box))
    .map((when) => ({
      kind: 'gap',
      level: 'hint',
      rowIds: [],
      text: 'No line fits here',
      when,
    }));
}

function findOverlaps(table: DecisionTable): readonly TableProblem[] {
  const space = new TableSpace(table);
  const boxes = table.rows.map((row) => space.boxOf(row));
  const hasText = table.inputs.some(({ type }) => type === 'text');
  return table.rows.flatMap((row, index): readonly TableProblem[] => {
    const isEmpty = boxes[index].some(({ size }) => size === 0);
    const before = boxes.slice(0, index);
    // Without looking at the texts, one line can seem to cover another that it doesn't.
    const isHidden =
      table.hit === 'first' && !hasText && isCovered(boxes[index], before);
    if (isEmpty || isHidden) {
      return [
        {
          kind: 'never',
          level: 'error',
          rowIds: [row.id],
          text: isEmpty
            ? 'Line {line} can never fit'
            : 'Line {line} never counts: the lines above it cover everything',
          values: { line: index + 1 },
        },
      ];
    }
    if (table.hit === 'first' || hasText) return [];
    return before.flatMap((box, at): readonly TableProblem[] => {
      const common = overlapOf(box, boxes[index]);
      if (!common) return [];
      const other = table.rows[at];
      return [
        {
          kind: 'overlap',
          level: isSame(other, row, table) ? 'hint' : 'error',
          rowIds: [other.id, row.id],
          text: 'Lines {one} and {other} both fit',
          values: { one: at + 1, other: index + 1 },
          when: space.cellsOf(common)[0],
        },
      ];
    });
  });
}

function isCovered(box: Box, others: readonly Box[]): boolean {
  const left = others.reduce<readonly Box[]>(
    (rest, other) =>
      rest.length > MOST_BOXES
        ? rest
        : rest.flatMap((one) => without(one, other)),
    [box],
  );
  return !left.length;
}

const isSame = (one: TableRow, other: TableRow, { outputs }: DecisionTable) =>
  outputs.every(({ name }) => one.then[name] === other.then[name]);

function findIncomplete({
  inputs,
  outputs,
  rows,
}: DecisionTable): readonly TableProblem[] {
  const problem = (
    text: string,
    values?: Phrase['values'],
    rowIds: readonly string[] = [],
  ): TableProblem => ({
    kind: 'incomplete',
    level: 'error',
    rowIds,
    text,
    ...(values ? { values } : {}),
  });
  if (!inputs.length) return [problem('Say what it looks at')];
  if (!outputs.length) return [problem('Say what it answers')];
  if (!rows.length) return [problem('Add a line')];
  const withoutOptions = [...inputs, ...outputs]
    .filter(({ type, options }) => type === 'choice' && !options?.length)
    .map(({ label }) =>
      problem('“{column}” needs something to choose from', { column: label }),
    );
  const withoutAnswer = rows.flatMap((row, index) =>
    outputs
      .filter(
        ({ name }) => row.then[name] === undefined || row.then[name] === '',
      )
      .map(({ label }) =>
        problem(
          'Line {line} doesn’t say “{column}”',
          { line: index + 1, column: label },
          [row.id],
        ),
      ),
  );
  return [...withoutOptions, ...withoutAnswer];
}
