import {
  AttributeDefinition,
  ListingType,
} from '@marketplace/core/configuration/util';
import { AttributeValues, hasValue } from './attribute-values';

/** One attribute across the compared listings, in the same order as they were given. */
export interface ComparisonRow {
  readonly attribute: AttributeDefinition;
  readonly values: readonly unknown[];
  /** Worth pointing out: not every listing says the same. */
  readonly differs: boolean;
}

/** Lines listings up next to each other. Leaves out what none of them says. */
export function compareListings(
  { attributes }: ListingType,
  listings: readonly AttributeValues[],
): ComparisonRow[] {
  return attributes
    .map((attribute) => {
      const values = listings.map((listing) => listing[attribute.name]);
      return { attribute, values, differs: new Set(values.map(key)).size > 1 };
    })
    .filter(({ values }) => values.some(hasValue));
}

/** The same for values that mean the same, whatever order their parts are in. */
function key(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(key).sort().join()}]`;
  if (typeof value !== 'object' || value === null) {
    return JSON.stringify(hasValue(value) ? value : null);
  }
  const parts = Object.entries(value).map(([name, part]) => name + key(part));
  return `{${parts.sort().join()}}`;
}
