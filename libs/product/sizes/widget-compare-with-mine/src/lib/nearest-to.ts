import { RowColumn } from '@marketplace/core/forms/util';
import { Measures, SizeChart, SizeRow } from '@marketplace/product/sizes/util';

export interface Compared {
  readonly row: SizeRow;
  /** How much more or less than the one at home, in centimeters. */
  readonly differences: readonly {
    readonly measure: RowColumn;
    readonly by: number;
  }[];
}

/** Every size compared with something somebody has. The nearest comes first. */
export function nearestTo(
  { rows, measures }: SizeChart,
  mine: Measures,
): readonly Compared[] {
  return rows
    .map((row) => ({
      row,
      differences: measures.flatMap((measure) => {
        const span = row.spans[measure.name];
        const known = mine[measure.name];
        return span && known ? [{ measure, by: span.to - known }] : [];
      }),
    }))
    .filter(({ differences }) => differences.length > 0)
    .sort((one, other) => distanceOf(one) - distanceOf(other));
}

/** One large difference is worse than several small ones. */
const distanceOf = ({ differences }: Compared): number =>
  differences.reduce((sum, { by }) => sum + by * by, 0) / differences.length;
