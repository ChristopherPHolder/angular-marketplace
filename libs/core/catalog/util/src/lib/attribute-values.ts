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

/** Those a market asked for by their name, in that order. Leaves out what isn't filled in. */
export function chosenAttributes(
  type: ListingType,
  values: AttributeValues,
  names: readonly string[],
): AttributeWithValue[] {
  return names.flatMap((name) => {
    const attribute = type.attributes.find((one) => one.name === name);
    const value = values[name];
    return attribute && hasValue(value) ? [{ attribute, value }] : [];
  });
}

/** Zero and "no" say something; an empty text or list doesn't. */
export function hasValue(value: unknown): boolean {
  if (Array.isArray(value)) return value.length > 0;
  return value !== undefined && value !== null && value !== '';
}

/**
 * The number behind a value, to sort and filter by: the amount of a price, the
 * value of a measurement, the start of a range, the width of something with
 * dimensions. A day and a moment count in milliseconds and a time of day in minutes.
 */
export function numberIn(value: unknown): number | undefined {
  if (typeof value === 'number') return value;
  if (typeof value === 'string') return momentIn(value);
  if (typeof value !== 'object' || value === null) return undefined;
  const {
    amount,
    value: inner,
    from,
    to,
    width,
  } = value as Record<string, unknown>;
  const main = amount ?? inner ?? from ?? width;
  if (main !== undefined) {
    return typeof main === 'object' ? undefined : numberIn(main);
  }
  // "Up to 12 years" starts at none.
  return typeof to === 'number' ? 0 : undefined;
}

/**
 * The words behind a value, to choose by: the value itself, the name of a
 * person or place, the town of an address, the days something is open.
 */
export function wordsIn(value: unknown): string[] {
  if (Array.isArray(value)) return value.flatMap(wordsIn);
  if (value === undefined || value === null) return [];
  if (typeof value !== 'object') return [String(value)];
  const { name, town, weekday } = value as Record<string, unknown>;
  return wordsIn(name ?? town ?? weekday);
}

function momentIn(text: string): number | undefined {
  if (/^\d{4}-\d{2}-\d{2}(T[\d:.]+(Z|[+-]\d{2}:\d{2})?)?$/.test(text)) {
    const time = Date.parse(text);
    return Number.isNaN(time) ? undefined : time;
  }
  const [, hours, minutes] = /^(\d{2}):(\d{2})$/.exec(text) ?? [];
  return hours ? Number(hours) * 60 + Number(minutes) : undefined;
}

/** What somebody wrote, or nothing when it isn't a text or a number. */
export function textIn(value: unknown): string | undefined {
  if (typeof value === 'number') return String(value);
  return typeof value === 'string' && value.trim() ? value.trim() : undefined;
}

/** The texts of a list. A single text counts as a list of one. */
export function textsIn(value: unknown): readonly string[] {
  const all: readonly unknown[] = Array.isArray(value) ? value : [value];
  return all.map(textIn).filter((text) => text !== undefined);
}

/**
 * A small table, which a listing keeps as one text per row:
 * `['2024-03-01 | New brakes | 84000']`.
 */
export function rowsIn(value: unknown): readonly (readonly string[])[] {
  return textsIn(value).map((row) => row.split('|').map((cell) => cell.trim()));
}
