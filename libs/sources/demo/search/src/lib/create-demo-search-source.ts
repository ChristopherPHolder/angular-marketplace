import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { SearchSource } from '@marketplace/core/search/contract';
import { wordsIn } from '@marketplace/core/catalog/util';
import { searchWithin } from '@marketplace/core/search/util';
import type {
  DemoConnection,
  ListingFacts,
} from '@marketplace/sources/demo/connection';

/** What somebody can buy now. */
const FINDABLE = ['live', 'reserved'];

export interface DemoSearchSource extends SearchSource {
  /**
   * From now on, exactly these can be found. A market that takes listings from
   * somewhere else brings all of them, the demo's included. Without a call, the
   * index holds what is in the demo.
   */
  feed(listings: readonly ListingFacts[]): void;
}

/** An index over everything in the demo, always up to date. */
export function createDemoSearchSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DemoSearchSource {
  const demo = connection.market(market);
  let fed: readonly ListingFacts[] | undefined;

  const listings = (): readonly ListingFacts[] => {
    const own: readonly ListingFacts[] =
      demo.opened<ListingFacts>('listing')?.all() ?? demo.world.listings;
    return (fed ?? own).filter(({ status = 'live' }) =>
      FINDABLE.includes(status),
    );
  };
  /** Also finds "Bicycle" and "Heat pump", which a title rarely says. */
  const words = ({
    title,
    type,
    sellerName,
    categoryName,
    attributes,
  }: ListingFacts) =>
    [
      title,
      market.catalog[type]?.label ?? type,
      sellerName,
      categoryName,
      ...Object.values(attributes)
        .flat()
        .filter((value) => typeof value === 'string'),
    ].join(' ');

  return {
    feed(all) {
      fed = all;
    },
    async search({ pageSize, facets, ...query }) {
      const found = searchWithin(listings(), query, {
        text: words,
        values: ({ attributes, ...listing }) => ({
          ...attributes,
          ...wordsOf(attributes, facets),
          ...listing,
        }),
        pageSize,
        facets,
      });
      return { ...found, items: found.items.map(({ id }) => id) };
    },
    async suggest({ text, limit }) {
      const start = text.trim().toLowerCase();
      if (!start) return [];
      const counts = new Map<string, number>();
      for (const { title, categoryName, sellerName } of listings()) {
        for (const phrase of new Set([categoryName, sellerName, title])) {
          const isMeant = ` ${phrase.toLowerCase()}`.includes(` ${start}`);
          if (isMeant) counts.set(phrase, (counts.get(phrase) ?? 0) + 1);
        }
      }
      return [...counts]
        .sort(
          ([one, many], [other, more]) =>
            more - many || one.localeCompare(other),
        )
        .slice(0, limit)
        .map(([phrase]) => phrase);
    },
  };
}

/** A brand is counted and chosen by its name, not by all that is known about it. */
const wordsOf = (
  attributes: ListingFacts['attributes'],
  names: readonly string[],
) =>
  Object.fromEntries(
    names
      .filter((name) => name in attributes)
      .map((name) => [name, wordsIn(attributes[name])]),
  );
