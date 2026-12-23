import { ListingType } from '@marketplace/core/configuration/util';
import { RowColumn } from '@marketplace/core/forms/util';
import { Measures } from './find-size';
import { SizeChart, chartOf } from './size-chart';

/** Reads what a browser kept. Half a measure is none. */
export const readMeasures = (stored: unknown): Measures =>
  Object.fromEntries(
    Object.entries(Object(stored)).filter(
      (one): one is [string, number] =>
        typeof one[1] === 'number' && one[1] > 0 && one[1] < 400,
    ),
  );

/** The usual sizes of one kind of listing, for pages that aren't about one. */
export interface KindOfSizes {
  /** Its name in the catalog. */
  readonly type: string;
  readonly label: string;
  readonly chart: SizeChart;
}

/** Every kind of listing here whose sizes can be measured. */
export const sizesIn = (
  catalog: Readonly<Record<string, ListingType>>,
): readonly KindOfSizes[] =>
  Object.entries(catalog).flatMap(([type, { label, attributes }]) => {
    const chart = attributes
      .filter(({ settings }) => settings?.['standard'])
      .map((attribute) => chartOf(attribute))
      .find((one) => one?.measures.length);
    return chart ? [{ type, label, chart }] : [];
  });

/** What all of them ask for, each once. */
export const measuresOf = (
  kinds: readonly KindOfSizes[],
): readonly RowColumn[] => [
  ...new Map(
    kinds
      .flatMap(({ chart }) => chart.measures)
      .map((measure) => [measure.name, measure] as const),
  ).values(),
];
