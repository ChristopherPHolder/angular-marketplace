import { Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
} from 'effect/http-api';
import { MarketConfiguration } from '@marketplace/core/configuration/util';
import { fromSearchParams } from '@marketplace/core/search/util';
import { ENTITY_RULES } from '@marketplace/server/entities';
import { item, refusals, textUpTo } from '@marketplace/server/http';
import {
  CurrentMarket,
  InMarket,
  Item,
  familyOf,
  inMarket,
} from '@marketplace/server/open-market';
import { FromVisitor } from '@marketplace/server/session';
import { SearchIndexes } from './search-indexes';

const PAGE_SIZE = 24;
const LAST_PAGE = 500;
const SUGGESTIONS = 8;

const Found = Schema.Struct({
  items: Schema.Array(item),
  total: Schema.Int,
  pageSize: Schema.Int,
  facets: Schema.Array(
    Schema.Struct({
      name: Schema.String,
      options: Schema.Array(
        Schema.Struct({ value: Schema.String, count: Schema.Int }),
      ),
    }),
  ),
});

const SearchApi = HttpApi.make('search').add(
  HttpApiGroup.make('search')
    .add(
      HttpApiEndpoint.get('search', '/search', {
        params: inMarket,
        // Which filters there are is up to the market, so only their size is checked.
        query: Schema.Record(Schema.String, textUpTo(2000)).check(
          Schema.isMaxProperties(60),
        ),
        success: Found,
        error: refusals,
      }),
      HttpApiEndpoint.get('suggestions', '/suggestions', {
        params: inMarket,
        query: { text: Schema.optionalKey(textUpTo(100)) },
        success: Schema.Array(Schema.String),
        error: refusals,
      }),
    )
    .prefix('/api/markets/:market')
    .middleware(InMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  SearchApi,
  'search',
  Effect.fnUntraced(function* (all) {
    const indexes = yield* SearchIndexes;
    return all
      .handle(
        'search',
        Effect.fnUntraced(function* ({ query }) {
          const market = yield* CurrentMarket;
          const wanted = fromSearchParams(query);
          const index = yield* indexes.of(market);
          const { categoryId } = wanted.filters;
          const found = yield* index.search({
            ...wanted,
            filters: Array.isArray(categoryId)
              ? {
                  ...wanted.filters,
                  categoryId: familiesOf(
                    yield* market.data.all('category'),
                    categoryId,
                  ),
                }
              : wanted.filters,
            text: wanted.text.slice(0, 200),
            page: Math.min(wanted.page, LAST_PAGE),
            market: market.name,
            pageSize: PAGE_SIZE,
            facets: facetsOf(yield* market.configuration),
          });
          const listings = yield* market.data.find('listing', found.items);
          // An index is always a little behind: something may be gone since.
          return { ...found, items: listings.filter(isPublic) };
        }),
      )
      .handle(
        'suggestions',
        Effect.fnUntraced(function* ({ query }) {
          const market = yield* CurrentMarket;
          const text = query.text?.trim();
          if (!text) return [];
          const index = yield* indexes.of(market);
          return yield* index.suggest({
            market: market.name,
            text,
            limit: SUGGESTIONS,
          });
        }),
      );
  }),
);

/**
 * `GET /search` with the parameters of `toSearchParams()`, and
 * `GET /suggestions?text=`. The index says what fits and in which order; the
 * details come from the source each listing belongs to.
 */
export const searchRoutes = HttpApiBuilder.layer(SearchApi).pipe(
  Layer.provide(handlers),
);

/** An index only compares. It doesn't know what is below a category. */
function familiesOf(
  categories: readonly Item[],
  ids: readonly string[],
): readonly string[] {
  return [...new Set(ids.flatMap((id) => [...familyOf(categories, id)]))];
}

/** Whatever the market lets people pick from a list. */
function facetsOf({ catalog }: MarketConfiguration): readonly string[] {
  const attributes = Object.values(catalog).flatMap((type) => type.attributes);
  const lists = attributes.filter(
    ({ filter }) => filter === 'list' || filter === 'menu',
  );
  return [...new Set(lists.map(({ name }) => name))];
}

function isPublic({ status }: Item): boolean {
  const { publicStatuses = [] } = ENTITY_RULES['listing'];
  return publicStatuses.includes(String(status));
}
