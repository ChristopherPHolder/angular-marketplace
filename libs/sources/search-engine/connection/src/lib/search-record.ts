import {
  AttributeValues,
  numberIn,
  wordsIn,
} from '@marketplace/core/catalog/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';

/** What the index has to know about a listing. Every source can say this much. */
export interface FindableListing {
  readonly id: string;
  readonly type: string;
  readonly title: string;
  readonly sellerName: string;
  readonly categoryName: string;
  readonly attributes: AttributeValues;
  readonly status?: string;
}

/** A listing the way an index likes it: flat, with words to find and numbers to compare. */
export interface SearchRecord {
  readonly objectId: string;
  readonly text: string;
  /** What to suggest while somebody types. */
  readonly phrases: readonly string[];
  readonly words: Readonly<Record<string, readonly string[]>>;
  readonly numbers: Readonly<Record<string, number>>;
}

/** What somebody can buy now. The others have no place in an index. */
const FINDABLE = ['live', 'reserved'];

export function isFindable({
  status = 'live',
}: Pick<FindableListing, 'status'>): boolean {
  return FINDABLE.includes(status);
}

export function toSearchRecord(
  listing: FindableListing,
  market: MarketConfiguration,
): SearchRecord {
  const { id, type, title, sellerName, categoryName, attributes, ...others } =
    listing;
  const said = Object.entries({
    ...attributes,
    ...others,
    type,
    title,
    sellerName,
    categoryName,
  });
  const words = said
    .map(([name, value]) => [name, [...new Set(wordsIn(value))]] as const)
    .filter(([, all]) => all.length > 0);
  const numbers = said.map(
    ([name, value]) => [name, numberIn(value) ?? momentIn(value)] as const,
  );
  return {
    objectId: id,
    text: [
      title,
      market.catalog[type]?.label ?? type,
      sellerName,
      categoryName,
      ...textIn(attributes),
    ].join(' '),
    phrases: [...new Set([categoryName, sellerName, title])],
    words: Object.fromEntries(words),
    numbers: Object.fromEntries(
      numbers.filter((one): one is [string, number] => one[1] !== undefined),
    ),
  };
}

const textIn = (attributes: AttributeValues) =>
  Object.values(attributes)
    .flat()
    .filter((value) => typeof value === 'string');

/** `2026-03-09T12:00:00Z` as a number, so the newest can come first. */
function momentIn(value: unknown): number | undefined {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(value)
    ? Date.parse(value)
    : undefined;
}
