import type {
  DecisionTable,
  TableCell,
  TableColumn,
  TableRow,
} from './decision-table';

/**
 * Everything a table could be asked, cut into pieces that no line cuts any
 * further. A number is cut wherever a line begins or ends; a choice has a
 * piece per option. A box is a set of pieces for each column.
 */
export type Box = readonly ReadonlySet<number>[];

type Piece =
  | { readonly from: number; readonly to: number }
  | { readonly option: string }
  | { readonly is: boolean };

export class TableSpace {
  private readonly pieces: readonly (readonly Piece[])[];
  /** Columns that can be cut. A free text could be anything. */
  private readonly columns: readonly TableColumn[];

  constructor(table: DecisionTable) {
    this.columns = table.inputs.filter(({ type }) => type !== 'text');
    this.pieces = this.columns.map((column) => piecesOf(column, table.rows));
  }

  get whole(): Box {
    return this.pieces.map((pieces) => new Set(pieces.keys()));
  }

  boxOf({ when }: TableRow): Box {
    return this.columns.map(({ name }, at) => {
      const cell = when[name];
      return new Set(
        [...this.pieces[at].keys()].filter(
          (index) => !cell || isIn(this.pieces[at][index], cell),
        ),
      );
    });
  }

  /** As the cells of a line. Numbers with a hole in between become several lines. */
  cellsOf(box: Box): readonly TableRow['when'][] {
    return this.columns.reduce<readonly TableRow['when'][]>(
      (lines, { name }, at) => {
        const cells = this.cellsIn(at, box[at]);
        return cells.flatMap((cell) =>
          lines.map((line) => (cell ? { ...line, [name]: cell } : line)),
        );
      },
      [{}],
    );
  }

  private cellsIn(
    at: number,
    chosen: ReadonlySet<number>,
  ): readonly (TableCell | undefined)[] {
    const pieces = this.pieces[at];
    if (chosen.size === pieces.length) return [undefined];
    const own = pieces.filter((_, index) => chosen.has(index));
    if (own.some((piece) => 'option' in piece)) {
      return [
        {
          in: own.flatMap((piece) => ('option' in piece ? [piece.option] : [])),
        },
      ];
    }
    const cells: { from: number; to: number }[] = [];
    for (const piece of own) {
      if ('is' in piece) return [{ is: piece.is }];
      if (!('from' in piece)) continue;
      const last = cells.at(-1);
      if (last?.to === piece.from) last.to = piece.to;
      else cells.push({ from: piece.from, to: piece.to });
    }
    return cells.map(({ from, to }) => ({
      ...(from === -Infinity ? {} : { from }),
      ...(to === Infinity ? {} : { to }),
    }));
  }
}

/** What both have in common, or nothing. */
export function overlapOf(one: Box, other: Box): Box | undefined {
  const both = one.map((pieces, at) =>
    only(pieces, (piece) => other[at].has(piece)),
  );
  return both.some(({ size }) => size === 0) ? undefined : both;
}

/** What is left of a box without another one, in pieces that don't overlap. */
export function without(box: Box, other: Box): readonly Box[] {
  const common = overlapOf(box, other);
  if (!common) return [box];
  const left: Box[] = [];
  for (const [at, pieces] of box.entries()) {
    const rest = only(pieces, (piece) => !common[at].has(piece));
    if (!rest.size) continue;
    left.push([...common.slice(0, at), rest, ...box.slice(at + 1)]);
  }
  return left;
}

const only = (
  pieces: ReadonlySet<number>,
  isWanted: (piece: number) => boolean,
) => new Set([...pieces].filter(isWanted));

function piecesOf(
  column: TableColumn,
  rows: readonly TableRow[],
): readonly Piece[] {
  const cells = rows.flatMap(({ when }) => when[column.name] ?? []);
  if (column.type === 'yes-no') return [{ is: true }, { is: false }];
  if (column.type === 'choice') {
    return (column.options ?? []).map(({ value }) => ({ option: value }));
  }
  const { min = -Infinity, max = Infinity } = column;
  const limits = cells.flatMap((cell) =>
    'from' in cell || 'to' in cell
      ? [(cell as { from?: number }).from, (cell as { to?: number }).to]
      : [],
  );
  const inside = limits.filter(
    (one) => one !== undefined && one > min && one <= max,
  );
  // The highest number is one there can be, so what comes after the last cut still counts.
  const cuts = [...new Set([min, ...(inside as number[]), Infinity])].sort(
    (a, b) => a - b,
  );
  return cuts.slice(1).map((to, index) => ({ from: cuts[index], to }));
}

function isIn(piece: Piece, cell: TableCell): boolean {
  if ('option' in piece) return 'in' in cell && cell.in.includes(piece.option);
  if ('is' in piece) return 'is' in cell && cell.is === piece.is;
  if ('is' in cell || 'in' in cell) return false;
  return (
    piece.from >= (cell.from ?? -Infinity) && piece.to <= (cell.to ?? Infinity)
  );
}
