import {
  AttributeDefinition,
  ListingType,
} from '@marketplace/core/configuration/util';
import { AttributeValues, numberIn } from './attribute-values';

export interface RangeFilter {
  readonly min?: number;
  readonly max?: number;
}

/** What was chosen: a range, some options, or yes or no. */
export type FilterValue = RangeFilter | readonly string[] | boolean;

/** By the attribute's name. */
export type FilterValues = Readonly<Record<string, FilterValue>>;

/** One filter beside the search results. */
export interface FilterDefinition {
  readonly name: string;
  readonly label: string;
  readonly kind: NonNullable<AttributeDefinition['filter']>;
  readonly unit?: string;
  readonly options: readonly string[];
  readonly attribute: AttributeDefinition;
}

export function filtersOf({ attributes }: ListingType): FilterDefinition[] {
  return attributes.flatMap((attribute) => {
    const { name, label, filter: kind, unit, options = [] } = attribute;
    return kind ? [{ name, label, kind, unit, options, attribute }] : [];
  });
}

/** Whether a listing is among what was asked for. No filters means everything is. */
export function matchesFilters(
  values: AttributeValues,
  filters: FilterValues,
): boolean {
  return Object.entries(filters).every(([name, wanted]) =>
    matches(values[name], wanted),
  );
}

/** Whether a filter leaves anything out. */
export function isFilterSet(filter: FilterValue | undefined): boolean {
  if (filter === undefined || typeof filter === 'boolean')
    return filter !== undefined;
  if (isList(filter)) return filter.length > 0;
  return filter.min !== undefined || filter.max !== undefined;
}

function matches(value: unknown, wanted: FilterValue): boolean {
  if (!isFilterSet(wanted)) return true;
  if (typeof wanted === 'boolean') return Boolean(value) === wanted;
  if (isList(wanted)) {
    const own = Array.isArray(value) ? value : [value];
    return own.some((one) => wanted.includes(String(one)));
  }
  const number = numberIn(value);
  if (number === undefined) return false;
  const { min = -Infinity, max = Infinity } = wanted;
  return number >= min && number <= max;
}

function isList(filter: FilterValue): filter is readonly string[] {
  return Array.isArray(filter);
}
