import { LengthUnit, convert } from '@marketplace/toolkit/units';

/** How large something is, in one unit for all sides. */
export interface Dimensions {
  readonly width: number;
  readonly height: number;
  /** Left out for flat things, such as a picture. */
  readonly depth?: number;
  readonly unit: LengthUnit;
}

/** What things are measured in, from small to large. */
export const DIMENSION_UNITS: readonly LengthUnit[] = [
  'mm',
  'cm',
  'm',
  'in',
  'ft',
];

/** @param unit the one to use when the value has none */
export function readDimensions(
  value: unknown,
  unit?: string,
): Dimensions | undefined {
  const parts = partsOf(value);
  const width = readSide(parts['width']);
  const height = readSide(parts['height']);
  const depth = readSide(parts['depth']);
  if (!width || !height) return undefined;
  return {
    width,
    height,
    ...(depth ? { depth } : {}),
    unit: dimensionUnit(parts['unit'] ?? unit),
  };
}

export function dimensionUnit(unit: unknown): LengthUnit {
  return DIMENSION_UNITS.find((one) => one === unit) ?? 'cm';
}

function readSide(value: unknown): number | undefined {
  const side = finite(value);
  return side !== undefined && side > 0 ? side : undefined;
}

export function inUnit(dimensions: Dimensions, unit: LengthUnit): Dimensions {
  const { width, height, depth } = dimensions;
  const side = (value: number) =>
    convert({ value, unit: dimensions.unit }, unit).value;
  return {
    width: side(width),
    height: side(height),
    ...(depth ? { depth: side(depth) } : {}),
    unit,
  };
}

/** Sources send whatever they like, so nothing in it is certain. */
function partsOf(value: unknown): Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {};
}

function finite(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value)
    ? value
    : undefined;
}
