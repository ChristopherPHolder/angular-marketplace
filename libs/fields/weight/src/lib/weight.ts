import { WeightUnit, convert } from '@marketplace/toolkit/units';

/** How heavy something is. Never less than nothing. A bare number is in the unit of the attribute. */
export interface Weight {
  readonly value: number;
  readonly unit?: WeightUnit;
}

/** From small to large, the way people list them. */
export const WEIGHT_UNITS: readonly WeightUnit[] = ['g', 'kg', 't', 'oz', 'lb'];

export function readWeight(value: unknown): Weight | undefined {
  const parts = typeof value === 'number' ? { value } : partsOf(value);
  const { value: number, unit } = parts as Record<string, unknown>;
  const known = WEIGHT_UNITS.find((one) => one === unit);
  const isAmount =
    typeof number === 'number' && number >= 0 && Number.isFinite(number);
  if (!isAmount || (unit !== undefined && !known)) return undefined;
  return known ? { value: number, unit: known } : { value: number };
}

/** With its unit: its own, the one of the attribute, or else kg. */
export function complete(
  { value, unit }: Weight,
  usual: string | undefined,
): Required<Weight> {
  const known = WEIGHT_UNITS.find((one) => one === usual);
  return { value, unit: unit ?? known ?? 'kg' };
}

/** What one person can be asked to lift, in kilograms. */
const ONE_PERSON = 25;

/** Worth knowing before somebody comes to pick it up alone. */
export function needsTwoPeople(weight: Required<Weight>): boolean {
  const { value } = convert(weight, 'kg');
  // Nobody carries two tons, with or without help.
  return value > ONE_PERSON && value <= 4 * ONE_PERSON;
}

/** Sources send whatever they like, so nothing in it is certain. */
function partsOf(value: unknown): Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {};
}
