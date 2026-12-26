import { AttributeValues, rowsIn } from '@marketplace/core/catalog/util';
import { Money, percentageOf } from '@marketplace/toolkit/money';

/** What it costs to get it to one part of the world, and how long that takes. */
export interface RegionTerms {
  /** Such as `home`, `europe` or `world`. */
  readonly region: string;
  /** Zero is free. */
  readonly shipping: number;
  readonly fromDays: number;
  readonly toDays: number;
  /**
   * A price of its own there. The price of the listing when left out, and
   * always at home.
   */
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

/** Which countries share a border, or nearly. Of those people can choose. */
const NEIGHBOURS: Readonly<Record<string, readonly string[]>> = {
  AT: ['CH', 'DE', 'IT'],
  BE: ['DE', 'FR', 'GB', 'NL'],
  CH: ['AT', 'DE', 'FR', 'IT'],
  DE: ['AT', 'BE', 'CH', 'FR', 'NL'],
  ES: ['FR', 'PT'],
  FR: ['BE', 'CH', 'DE', 'ES', 'GB', 'IT'],
  GB: ['BE', 'FR', 'NL'],
  IT: ['AT', 'CH', 'FR'],
  NL: ['BE', 'DE', 'GB'],
  PT: ['ES'],
};

/** Where a country is, seen from another one. Both by their codes. Nobody is far from a place nobody named. */
export function regionOf(from: string, to: string): string {
  if (!from || !to || from === to) return 'home';
  if (NEIGHBOURS[from]?.includes(to)) return 'neighbours';
  return Object.hasOwn(NEIGHBOURS, to) ? 'europe' : 'world';
}

/**
 * What somebody in that region pays. The seller only says what one costs there,
 * so a version or a dozen gets dearer or cheaper by the same share.
 *
 * @param usual the price of the listing
 * @param price of what somebody chose, if that is another one
 */
export function priceInRegion(
  terms: Pick<RegionTerms, 'region' | 'amount'> | undefined,
  usual: Money,
  price = usual,
): Money {
  if (!terms?.amount || terms.region === 'home' || !usual.amount) return price;
  return percentageOf(price, (100 * terms.amount) / usual.amount);
}

const FREE_FROM = 'ships-free-from';

/** From an order of so much on, sending is free. */
export const freeFromIn = (attributes: AttributeValues): number | undefined => {
  const value = Number(attributes[FREE_FROM]);
  return value > 0 ? value : undefined;
};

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
  freeFrom = freeFromIn(attributes),
): AttributeValues {
  const { 'ships-to': _, [FREE_FROM]: __, ...others } = attributes;
  if (!regions.length) return others;
  return {
    ...others,
    ...(freeFrom && { [FREE_FROM]: freeFrom }),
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
