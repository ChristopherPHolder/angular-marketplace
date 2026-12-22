import {
  AttributeDefinition,
  ListingType,
} from '@marketplace/core/configuration/util';

/** What is said about one listing, by the attribute's name. */
export type AttributeValues = Readonly<Record<string, unknown>>;

export interface AttributeWithValue {
  readonly attribute: AttributeDefinition;
  readonly value: unknown;
}

/** One part of a specification table. Attributes without a group come together under none. */
export interface AttributeGroup {
  readonly label: string | undefined;
  readonly attributes: readonly AttributeWithValue[];
}

/** Everything known about a listing, for a specification table. Leaves out what isn't filled in. */
export function groupAttributes(
  type: ListingType,
  values: AttributeValues,
): AttributeGroup[] {
  const groups = new Map<string | undefined, AttributeWithValue[]>();
  for (const attribute of type.attributes) {
    const value = values[attribute.name];
    if (!hasValue(value)) continue;
    const group = groups.get(attribute.group) ?? [];
    groups.set(attribute.group, [...group, { attribute, value }]);
  }
  return [...groups].map(([label, attributes]) => ({ label, attributes }));
}

/** The few facts a card has room for, in the order the market put them. */
export function cardAttributes(
  type: ListingType,
  values: AttributeValues,
  limit = 3,
): AttributeWithValue[] {
  return type.attributes
    .filter(({ onCard, name }) => onCard && hasValue(values[name]))
    .slice(0, limit)
    .map((attribute) => ({ attribute, value: values[attribute.name] }));
}

/** Zero and "no" say something; an empty text or list doesn't. */
export function hasValue(value: unknown): boolean {
  if (Array.isArray(value)) return value.length > 0;
  return value !== undefined && value !== null && value !== '';
}

/**
 * The number behind a value, to sort and filter by: the amount of a price,
 * the value of a measurement, or the number itself.
 */
export function numberIn(value: unknown): number | undefined {
  if (typeof value === 'number') return value;
  if (typeof value !== 'object' || value === null) return undefined;
  const { amount, value: inner } = value as Record<string, unknown>;
  return [amount, inner].find((one) => typeof one === 'number') as
    | number
    | undefined;
}
