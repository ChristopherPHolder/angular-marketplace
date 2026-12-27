import { Array, Effect } from 'effect';
import { readSearch } from '@marketplace/core/search/util';
import type { SavedSearch } from '@marketplace/entities/saved-search/model';
import { StaysUp } from '@marketplace/server/http';
import { sellerBehind, tellPerson } from '@marketplace/server/live';
import {
  EntityChange,
  Item,
  onEntityChanges,
} from '@marketplace/server/open-market';
import { findIn } from './find-in';
import { SearchIndexes } from './search-indexes';

/** Out of a pause it isn't new: everybody could see it before. */
const NOT_SEEN_YET: readonly unknown[] = [undefined, 'draft', 'review'];

/**
 * Something new is on sale: whoever saved a search it fits hears about it. The
 * index decides what fits, as it does on the page of the results, and what just
 * came is among its newest.
 */
export const tellSearchers = Effect.fn('tellSearchers')(function* ({
  market,
  kind,
  item,
  before,
}: EntityChange) {
  const isNew =
    kind === 'listing' &&
    item['status'] === 'live' &&
    NOT_SEEN_YET.includes(before?.['status']);
  if (!isNew) return;
  const { modules } = yield* market.configuration;
  if (!modules.includes('search/saved-searches')) return;
  const saved = (yield* market.data.all('saved-search', {
    filters: { status: 'watching' },
  })) as readonly unknown[] as readonly SavedSearch[];
  if (!saved.length) return;

  const index = yield* (yield* SearchIndexes).of(market);
  const seller = yield* sellerBehind(market.data, item);
  // Nobody has to hear about their own things, or about one thing twice.
  const knows = new Set<unknown>([seller]);
  const byQuery = Array.groupBy(saved, ({ query }) => query);
  for (const [query, ones] of Object.entries(byQuery)) {
    const waiting = ones.filter(({ userId }) => !knows.has(userId));
    if (!waiting.length) continue;
    const { items } = yield* findIn(index, market, {
      ...readSearch(query),
      sort: '-publishedAt',
      page: 1,
    });
    if (!items.includes(item.id)) continue;
    for (const { userId, name } of waiting) {
      if (knows.has(userId)) continue;
      knows.add(userId);
      yield* tellPerson(userId, newMatch(item, name), market);
    }
  }
});

const newMatch = (item: Item, search: string) =>
  ({
    topic: 'search.new-match',
    text: 'New for your search “{search}”',
    values: { search },
    about: item.id,
    detail: String(item['title']),
    link: `listing/details/${item.id}`,
  }) as const;

/**
 * Listens to what goes on sale. A workflow of the market may hold something back
 * at once, such as one without pictures, and then nobody finds it any more.
 * Where there is no later, whoever made the change would wait for it.
 */
export const searchAlerts = onEntityChanges((change) =>
  Effect.flatMap(StaysUp, (hasLater) =>
    Effect.delay(tellSearchers(change), hasLater ? '5 seconds' : 0),
  ),
);
