import { AttributeValues, rowsIn } from '@marketplace/core/catalog/util';

/** What it costs to get it to one part of the world, and how long that takes. */
export interface RegionTerms {
  /** Such as `home`, `europe` or `world`. */
  readonly region: string;
  /** Zero is free. */
  readonly shipping: number;
  readonly fromDays: number;
  readonly toDays: number;
  /** A price of its own there. The price of the listing when left out. */
  readonly amount?: number;
}

export const REGIONS: readonly {
  readonly region: string;
  readonly label: string;
}[] = [
  { region: 'home', label: 'In my country' },
  { region: 'neighbours', label: 'Neighbouring countries' },
  { region: 'europe', label: 'The rest of Europe' },
  { region: 'world', label: 'Everywhere else' },
];

const number = (text: string | undefined) => {
  const value = Number(text);
  return text && Number.isFinite(value) ? value : undefined;
};

/** A listing keeps them as rows: `europe | 12 | 4 | 7 | 95`. */
export function regionsIn(attributes: AttributeValues): readonly RegionTerms[] {
  return rowsIn(attributes['ships-to']).flatMap(
    ([region, shipping, fromDays, toDays, amount]) =>
      region
        ? [
            {
              region,
              shipping: number(shipping) ?? 0,
              fromDays: number(fromDays) ?? 1,
              toDays: number(toDays) ?? 5,
              ...(number(amount) !== undefined && { amount: number(amount) }),
            },
          ]
        : [],
  );
}

export function withRegions(
  attributes: AttributeValues,
  regions: readonly RegionTerms[],
): AttributeValues {
  const { 'ships-to': _, ...others } = attributes;
  if (!regions.length) return others;
  return {
    ...others,
    'ships-to': regions.map(({ region, shipping, fromDays, toDays, amount }) =>
      [region, shipping, fromDays, toDays, ...(amount ? [amount] : [])].join(
        ' | ',
      ),
    ),
  };
}

/** Switches a region on or off, in the order of `REGIONS`. */
export function toggleRegion(
  regions: readonly RegionTerms[],
  region: string,
): readonly RegionTerms[] {
  if (regions.some((one) => one.region === region)) {
    return regions.filter((one) => one.region !== region);
  }
  const place = REGIONS.findIndex((one) => one.region === region);
  const added: RegionTerms = {
    region,
    shipping: 5 + place * 5,
    fromDays: 1 + place,
    toDays: 3 + place * 3,
  };
  const order = REGIONS.map((one) => one.region);
  return [...regions, added].toSorted(
    (one, other) => order.indexOf(one.region) - order.indexOf(other.region),
  );
}
