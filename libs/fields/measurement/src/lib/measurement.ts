import { Unit } from '@marketplace/toolkit/units';

/** Any number with a unit, also one nobody can convert, such as decibels. */
export interface Measurement {
  readonly value: number;
  /** The one of the attribute when it is left out. */
  readonly unit?: string;
}

/** What there is to choose from, unless the market has a unit of its own. */
export const MEASUREMENT_UNITS: readonly Unit[] = [
  'mm',
  'cm',
  'm',
  'km',
  'cm2',
  'm2',
  'ha',
  'in',
  'ft',
  'ft2',
  'ac',
];

export function readMeasurement(value: unknown): Measurement | undefined {
  const parts = typeof value === 'number' ? { value } : partsOf(value);
  const { value: number, unit } = parts as Record<string, unknown>;
  if (typeof number !== 'number' || !Number.isFinite(number)) return undefined;
  return typeof unit === 'string' && unit
    ? { value: number, unit }
    : { value: number };
}

/** Markets write m², computers m2. */
export function knownUnit(unit: string): Unit | undefined {
  const plain = unit.replace('²', '2').replace('³', '3');
  return MEASUREMENT_UNITS.find((known) => known === plain);
}

/** Sources send whatever they like, so nothing in it is certain. */
function partsOf(value: unknown): Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {};
}
