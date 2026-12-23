import { listingVariants } from '@marketplace/entities/listing/model';
import type { AttributeValues } from '@marketplace/core/catalog/util';

/** Something buyers choose between, such as the size. */
export interface VersionChoice {
  readonly name: string;
  readonly values: readonly string[];
}

/** One combination, such as moss green in M. */
export interface Version {
  /** In the order of the choices: `['Moss', 'M']`. */
  readonly values: readonly string[];
  readonly left: number;
  /** When it isn't the price of the listing. */
  readonly amount?: number;
  /** Which photo shows it, from 0. */
  readonly picture?: number;
}

export interface Versions {
  readonly choices: readonly VersionChoice[];
  readonly versions: readonly Version[];
  /** By value: `{ Moss: '#6b7d4f' }`. */
  readonly colors: Readonly<Record<string, string>>;
}

export const NO_VERSIONS: Versions = { choices: [], versions: [], colors: {} };

/** More than this, and nobody finds their way around. */
export const MOST_VERSIONS = 120;

const keyOf = (values: readonly string[]) => values.join('\u0000');

/** Every combination of the choices. What was known about one stays. */
export function combine(
  { choices, versions, colors }: Versions,
  next: readonly VersionChoice[] = choices,
): Versions {
  const known = new Map(versions.map((one) => [keyOf(one.values), one]));
  const real = next.filter(({ values }) => values.length);
  const all = real.reduce<readonly (readonly string[])[]>(
    (rows, { values }) =>
      rows.flatMap((row) => values.map((value) => [...row, value])),
    [[]],
  );
  return {
    choices: next,
    colors,
    versions: real.length
      ? all
          .slice(0, MOST_VERSIONS)
          .map((values) => known.get(keyOf(values)) ?? { values, left: 0 })
      : [],
  };
}

/** The versions a listing has, as the editor shows them. */
export function versionsIn(attributes: AttributeValues): Versions {
  const variants = listingVariants({
    attributes,
    price: { amount: 0, currency: 'EUR' },
  });
  const names = [
    ...new Set(variants.flatMap(({ options }) => Object.keys(options))),
  ];
  return {
    choices: names.map((name) => ({
      name,
      values: [
        ...new Set(variants.flatMap(({ options }) => options[name] ?? [])),
      ],
    })),
    colors: Object.assign({}, ...variants.map(({ colors }) => colors)),
    versions: variants.map(({ options, left, price, image }) => ({
      values: names.map((name) => options[name] ?? ''),
      left,
      ...(price && { amount: price.amount }),
      ...(image !== undefined && { picture: image }),
    })),
  };
}

/** Signs that hold a listing's versions together, which nobody may write into one. */
const clean = (text: string) => text.replace(/[|;=#]/g, ' ').trim();

/** The way a listing keeps them, see `listingVariants`. */
export function withVersions(
  attributes: AttributeValues,
  { choices, versions, colors }: Versions,
): AttributeValues {
  const { variants: _, ...others } = attributes;
  const named = choices.filter(({ values }) => values.length);
  if (!versions.length) return others;
  return {
    ...others,
    variants: versions.map(({ values, left, amount, picture }) => {
      const told = values
        .map((value, index) => {
          const color = colors[value];
          return `${clean(named[index]?.name ?? '')}=${clean(value)}${color ? ` ${color}` : ''}`;
        })
        .join('; ');
      return [
        told,
        left,
        picture === undefined ? '' : picture + 1,
        amount ?? '',
      ]
        .join(' | ')
        .replace(/( \| )+$/, '')
        .trimEnd();
    }),
  };
}

export function leftInAll({ versions }: Versions): number {
  return versions.reduce((sum, { left }) => sum + left, 0);
}
