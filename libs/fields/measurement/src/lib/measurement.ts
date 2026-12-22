import {
  Quantity,
  Unit,
  UnitKind,
  convert,
  kindOfUnit,
  toReadable,
} from '@marketplace/toolkit/units';

/** Any number with a unit, also one nobody can convert, such as decibels. */
export interface Measurement {
  readonly value: number;
  /** The one of the attribute when it is left out. */
  readonly unit?: string;
}

/** What a market decides about one of its measurements. */
export interface MeasurementOptions {
  /** It says how far away something is, so people also read how long they walk. */
  readonly isAway: boolean;
  /** What to know from a number on, such as "Takes two people to carry" from 25 kg. */
  readonly note?: {
    readonly text: string;
    readonly from: number;
    readonly to: number;
  };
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
  'g',
  'kg',
  't',
  'ml',
  'l',
  'm3',
  'in',
  'ft',
  'mi',
  'ft2',
  'ac',
  'oz',
  'lb',
  'fl oz',
  'gal',
];
const IMPERIAL = ['in', 'ft', 'mi', 'ft2', 'ac', 'oz', 'lb', 'fl oz', 'gal'];

export function readMeasurement(value: unknown): Measurement | undefined {
  const parts = typeof value === 'number' ? { value } : partsOf(value);
  const { value: number, unit } = parts as Record<string, unknown>;
  if (typeof number !== 'number' || !Number.isFinite(number)) return undefined;
  if (typeof unit !== 'string' || !unit) return { value: number };
  return number < 0 && isAmount(unit) ? undefined : { value: number, unit };
}

/** @param settings what the market wrote down for the attribute */
export function readMeasurementOptions(settings: unknown): MeasurementOptions {
  const { away, note, noteFrom, noteTo } = partsOf(settings);
  const text = textIn(note);
  return {
    isAway: away === true,
    note:
      (text && {
        text,
        from: finite(noteFrom) ?? -Infinity,
        to: finite(noteTo) ?? Infinity,
      }) ||
      undefined,
  };
}

/** Markets write m², computers m2. */
export function knownUnit(unit = ''): Unit | undefined {
  const plain = unit.replace('²', '2').replace('³', '3');
  return MEASUREMENT_UNITS.find((known) => known === plain);
}

/** Nothing weighs less than nothing. The change of a length can, such as an offset. */
export function isAmount(unit: string | undefined): boolean {
  const known = knownUnit(unit);
  return !!known && ['weight', 'volume'].includes(kindOfUnit(known));
}

/** The same in the other system: 82 m² is 883 ft². Nothing for units of a market of its own. */
export function inOtherUnits(
  { value, unit }: Measurement,
  usual?: string,
): Quantity | undefined {
  const known = knownUnit(unit ?? usual);
  return (
    known &&
    toReadable(
      { value, unit: known },
      IMPERIAL.includes(known) ? 'metric' : 'imperial',
    )
  );
}

/** What everything is compared in when the market has no unit for it. */
const COMPARED_IN: Partial<Record<UnitKind, Unit>> = {
  weight: 'kg',
  volume: 'l',
};

/** For all the same unit, or 900 g looks heavier than 1.2 kg. */
export function toCompare(
  { value, unit }: Measurement,
  usual?: string,
): Measurement {
  const known = knownUnit(unit ?? usual);
  if (!known) return { value, unit: unit ?? usual };
  const kind = kindOfUnit(known);
  const wanted = knownUnit(usual);
  const fits = wanted && kindOfUnit(wanted) === kind;
  return convert(
    { value, unit: known },
    fits ? wanted : (COMPARED_IN[kind] ?? known),
  );
}

/** What sellers can choose from. Weights and volumes come as they stand on the label, a flat always in the unit of the market. */
export function unitsFor(
  unit: string | undefined,
  { isAway }: MeasurementOptions,
): readonly Unit[] {
  if (isAway) return ['m', 'km', 'ft', 'mi'];
  const known = knownUnit(unit);
  if (!known) return unit ? [] : MEASUREMENT_UNITS;
  return isAmount(unit)
    ? MEASUREMENT_UNITS.filter((one) => kindOfUnit(one) === kindOfUnit(known))
    : [];
}

/** Worth knowing before somebody comes to pick it up alone. */
export function noteAbout(
  measurement: Measurement,
  usual: string | undefined,
  { note }: MeasurementOptions,
): string | undefined {
  if (!note) return undefined;
  const { value } = toCompare(measurement, usual);
  return value >= note.from && value <= note.to ? note.text : undefined;
}

/** Meters somebody walks in a minute, with a traffic light now and then. */
const WALKING = 80;
const LONGEST_WALK = 45;

/** In minutes, or nothing when hardly anybody would walk there. */
export function walkingTime(
  { value, unit }: Measurement,
  usual?: string,
): number | undefined {
  const known = knownUnit(unit ?? usual) ?? 'km';
  if (kindOfUnit(known) !== 'length' || value < 0) return undefined;
  const meters = convert({ value, unit: known }, 'm').value;
  const minutes = Math.ceil(meters / WALKING);
  return minutes <= LONGEST_WALK ? minutes : undefined;
}

/** Sources send whatever they like, so nothing in it is certain. */
function partsOf(value: unknown): Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {};
}

function textIn(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}

function finite(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value)
    ? value
    : undefined;
}
