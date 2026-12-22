import { LengthUnit, convert } from '@marketplace/toolkit/units';

/** How far away something is. A bare number is in the unit of the attribute. */
export interface Distance {
  readonly value: number;
  readonly unit?: LengthUnit;
}

/** From small to large, the way people list them. */
export const DISTANCE_UNITS: readonly LengthUnit[] = ['m', 'km', 'ft', 'mi'];

export function readDistance(value: unknown): Distance | undefined {
  const parts = typeof value === 'number' ? { value } : partsOf(value);
  const { value: number, unit } = parts as Record<string, unknown>;
  const known = DISTANCE_UNITS.find((one) => one === unit);
  const isAmount =
    typeof number === 'number' && number >= 0 && Number.isFinite(number);
  if (!isAmount || (unit !== undefined && !known)) return undefined;
  return known ? { value: number, unit: known } : { value: number };
}

/** With its unit: its own, the one of the attribute, or else km. */
export function complete(
  { value, unit }: Distance,
  usual: string | undefined,
): Required<Distance> {
  const known = DISTANCE_UNITS.find((one) => one === usual);
  return { value, unit: unit ?? known ?? 'km' };
}

/** Meters somebody walks in a minute, with a traffic light now and then. */
const WALKING = 80;
const LONGEST_WALK = 45;

/** In minutes, or nothing when hardly anybody would walk there. */
export function walkingTime(distance: Required<Distance>): number | undefined {
  const minutes = Math.ceil(convert(distance, 'm').value / WALKING);
  return minutes <= LONGEST_WALK ? minutes : undefined;
}

/** Sources send whatever they like, so nothing in it is certain. */
function partsOf(value: unknown): Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {};
}
