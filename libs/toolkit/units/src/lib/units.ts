/** Each unit in the first one of its kind. Spoons and cups are left to recipes. */
const KINDS = {
  length: {
    m: 1,
    mm: 0.001,
    cm: 0.01,
    km: 1000,
    in: 0.0254,
    ft: 0.3048,
    yd: 0.9144,
    mi: 1609.344,
  },
  area: {
    m2: 1,
    cm2: 0.0001,
    ha: 10_000,
    km2: 1_000_000,
    in2: 0.00064516,
    ft2: 0.09290304,
    ac: 4046.8564224,
    mi2: 2_589_988.110336,
  },
  volume: {
    l: 1,
    ml: 0.001,
    m3: 1000,
    'fl oz': 0.0295735295625,
    gal: 3.785411784,
    ft3: 28.316846592,
  },
  weight: {
    kg: 1,
    g: 0.001,
    t: 1000,
    oz: 0.028349523125,
    lb: 0.45359237,
  },
} as const;

type Kinds = typeof KINDS;
export type UnitKind = keyof Kinds;
export type LengthUnit = keyof Kinds['length'];
export type AreaUnit = keyof Kinds['area'];
export type VolumeUnit = keyof Kinds['volume'];
export type WeightUnit = keyof Kinds['weight'];
export type Unit = LengthUnit | AreaUnit | VolumeUnit | WeightUnit;
export type UnitSystem = 'metric' | 'imperial';

export interface Quantity {
  readonly value: number;
  readonly unit: Unit;
}

/** What people actually say, from large to small. Nobody writes 0.02 m³ of milk. */
const EVERYDAY: Readonly<
  Record<UnitSystem, Readonly<Record<UnitKind, readonly Unit[]>>>
> = {
  metric: {
    length: ['km', 'm', 'cm', 'mm'],
    area: ['km2', 'ha', 'm2', 'cm2'],
    volume: ['m3', 'l', 'ml'],
    weight: ['t', 'kg', 'g'],
  },
  imperial: {
    length: ['mi', 'ft', 'in'],
    area: ['mi2', 'ac', 'ft2', 'in2'],
    volume: ['gal', 'fl oz'],
    weight: ['lb', 'oz'],
  },
};

export function kindOfUnit(unit: Unit): UnitKind {
  const kind = (Object.keys(KINDS) as UnitKind[]).find(
    (name) => unit in KINDS[name],
  );
  if (!kind) throw new Error(`"${unit}" isn't a known unit`);
  return kind;
}

/** Gallons and fluid ounces are the American ones. */
export function convert({ value, unit }: Quantity, to: Unit): Quantity {
  if (unit === to) return { value, unit };
  if (kindOfUnit(unit) !== kindOfUnit(to)) {
    throw new Error(`Can't turn ${unit} into ${to}`);
  }
  // Twelve digits hide what computers add to 0.1 + 0.2, and are more than anyone measures.
  const converted = Number(
    ((value * sizeOf(unit)) / sizeOf(to)).toPrecision(12),
  );
  return { value: converted, unit: to };
}

/** Picks the largest unit that gives at least 1: 0.45 m becomes 45 cm. */
export function toReadable(quantity: Quantity, system: UnitSystem): Quantity {
  const options = EVERYDAY[system][kindOfUnit(quantity.unit)].map((unit) =>
    convert(quantity, unit),
  );
  return (
    options.find(({ value }) => Math.abs(value) >= 1) ??
    (quantity.value === 0 ? quantity : options[options.length - 1])
  );
}

/** Such as "1,250 m²". Large numbers lose the decimals that don't matter. */
export function formatQuantity(
  { value, unit }: Quantity,
  language = 'en',
): string {
  const number = new Intl.NumberFormat(language, {
    maximumFractionDigits:
      Math.abs(value) < 10 ? 2 : Math.abs(value) < 100 ? 1 : 0,
  }).format(value);
  // A space that doesn't break, so the unit stays on the same line.
  return `${number}\u00a0${unit.replace('2', '²').replace('3', '³')}`;
}

/** @param country ISO 3166, such as `US` */
export function unitSystemOf(country: string): UnitSystem {
  return ['US', 'LR', 'MM'].includes(country) ? 'imperial' : 'metric';
}

function sizeOf(unit: Unit): number {
  const sizes: Readonly<Record<string, number>> = KINDS[kindOfUnit(unit)];
  return sizes[unit];
}
