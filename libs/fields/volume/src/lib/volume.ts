import { Quantity, VolumeUnit, convert } from '@marketplace/toolkit/units';

/** How much fits into something, or how much of a liquid there is. A bare number is in the unit of the attribute. */
export interface Volume {
  readonly value: number;
  readonly unit?: VolumeUnit;
}

/** From small to large, the way people list them. */
export const VOLUME_UNITS: readonly VolumeUnit[] = [
  'ml',
  'l',
  'm3',
  'fl oz',
  'gal',
];

export function readVolume(value: unknown): Volume | undefined {
  const parts = typeof value === 'number' ? { value } : partsOf(value);
  const { value: number, unit } = parts as Record<string, unknown>;
  const known = VOLUME_UNITS.find((one) => one === unit);
  const isAmount =
    typeof number === 'number' && number >= 0 && Number.isFinite(number);
  if (!isAmount || (unit !== undefined && !known)) return undefined;
  return known ? { value: number, unit: known } : { value: number };
}

/** With its unit: its own, the one of the attribute, or else l. */
export function complete(
  { value, unit }: Volume,
  usual: string | undefined,
): Required<Volume> {
  const known = VOLUME_UNITS.find((one) => one === usual);
  return { value, unit: unit ?? known ?? 'l' };
}

/** Bottles say 750 ml, people say 0.75 l. Uses what is on the bottle below a liter. */
export function likeOnTheLabel(volume: Required<Volume>): Quantity {
  return volume.unit === 'l' && volume.value > 0 && volume.value < 1
    ? convert(volume, 'ml')
    : volume;
}

/** Sources send whatever they like, so nothing in it is certain. */
function partsOf(value: unknown): Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {};
}
