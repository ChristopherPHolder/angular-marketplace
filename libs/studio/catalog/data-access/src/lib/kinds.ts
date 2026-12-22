import {
  AttributeDefinition,
  ListingType,
  MarketConfiguration,
} from '@marketplace/core/configuration/util';
import { slugify } from '@marketplace/toolkit/text';

export type Catalog = MarketConfiguration['catalog'];

/** Something that can be sold in a market, and everything that is asked about it. */
export interface Kind extends ListingType {
  /** What listings call it. It never changes, or they would lose it. */
  readonly name: string;
}

/** One question, and every kind of listing that asks it. */
export interface AttributeUse {
  readonly name: string;
  readonly label: string;
  readonly askedBy: readonly {
    readonly kind: Kind;
    readonly attribute: AttributeDefinition;
  }[];
  /** What the kinds don't agree on. Nothing means it is the same everywhere. */
  readonly differences: readonly AttributeDifference[];
}

const COMPARED = [
  'label',
  'type',
  'unit',
  'options',
  'group',
  'filter',
  'onCard',
  'required',
  'settings',
] as const satisfies readonly (keyof AttributeDefinition)[];
export type AttributeDifference = (typeof COMPARED)[number];

export const kindsIn = (catalog: Catalog): readonly Kind[] =>
  Object.entries(catalog).map(([name, type]) => ({ ...type, name }));

/** A name for the configuration that nothing has yet: `shoe-size-2`. */
export function freeName(label: string, taken: readonly string[]): string {
  const name = slugify(label) || 'other';
  if (!taken.includes(name)) return name;
  let next = 2;
  while (taken.includes(`${name}-${next}`)) next++;
  return `${name}-${next}`;
}

/** Filters of a market work across kinds only when they ask the same way. */
export function attributeUses(kinds: readonly Kind[]): readonly AttributeUse[] {
  const uses = new Map<string, AttributeUse['askedBy']>();
  for (const kind of kinds) {
    for (const attribute of kind.attributes) {
      const before = uses.get(attribute.name) ?? [];
      uses.set(attribute.name, [...before, { kind, attribute }]);
    }
  }
  return [...uses].map(([name, askedBy]) => ({
    name,
    label: askedBy[0].attribute.label,
    askedBy,
    differences: differencesOf(askedBy.map(({ attribute }) => attribute)),
  }));
}

export function differencesOf(
  attributes: readonly AttributeDefinition[],
): readonly AttributeDifference[] {
  return COMPARED.filter((part) => {
    // Not saying anything is the same as saying no.
    const said = attributes.map((one) => JSON.stringify(one[part] || null));
    return new Set(said).size > 1;
  });
}
