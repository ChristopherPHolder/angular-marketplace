import {
  LengthUnit,
  convert as convertQuantity,
} from '@marketplace/toolkit/units';
import { roughly } from '@marketplace/product/basics/util';

const LENGTHS: readonly string[] = [
  'mm',
  'cm',
  'm',
  'in',
  'ft',
] satisfies readonly LengthUnit[];

export const isLength = (unit: string | undefined): unit is LengthUnit =>
  unit !== undefined && LENGTHS.includes(unit);

/** Anything that isn't a length counts as centimeters. */
export const convert = (
  value: number,
  from: string | undefined,
  to: LengthUnit,
): number =>
  convertQuantity({ value, unit: isLength(from) ? from : 'cm' }, to).value;

/** `88-92`, `88 – 92`, or `92` for everybody up to there. */
export function numbersIn(cell: string | undefined): readonly number[] {
  const found = /^\s*(\d+(?:\.\d+)?)(?:\s*[-–]\s*(\d+(?:\.\d+)?))?\s*$/.exec(
    cell ?? '',
  );
  return found
    ? found
        .slice(1)
        .filter((one) => one !== undefined)
        .map(Number)
    : [];
}

/** What a cell says, in another unit: `88-92` in cm is `34.6–36.2` in inches. */
export function cellIn(
  cell: string,
  from: string | undefined,
  to: LengthUnit,
): string {
  const numbers = numbersIn(cell);
  if (!numbers.length || !isLength(from)) return cell;
  return numbers
    .map((one) => (from === to ? one : roughly(convert(one, from, to))))
    .join('–');
}
