import { Effect, Layer } from 'effect';
import { HttpRouter } from 'effect/http';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiMiddleware,
  HttpApiSchema,
} from 'effect/http-api';
import { fromQueryParams } from '@marketplace/core/api/util';
import {
  Body,
  BodyLimit,
  KB,
  NotFound,
  Unreadable,
  item as anyItem,
  listQueryWith,
  oneOf,
  openFields,
  pageOf,
  refusals,
  sourceId,
  Does,
  routesOf,
} from '@marketplace/server/http';
import {
  CurrentMarket,
  InMarket,
  Item,
  MarketData,
  countListings,
  inMarket,
  ChangeChecks,
} from '@marketplace/server/open-market';
import {
  CurrentVisitor,
  FromVisitor,
  Visitor,
  asSignedIn,
} from '@marketplace/server/session';
import { EntityAccess, entityAccess } from './entity-access';
import { makeLookup } from './entity-lookup';
import { ENTITY_RULES, KIND_BY_PLURAL } from './entity-rules';
import { withOwnMessages } from './own-messages';
import { checkSelling } from './selling-checks';
import { makeEntityWriter } from './write-entity';

const PAGE_SIZE = 24;
const IDS_AT_ONCE = 100;
const SIDES: readonly string[] = ['buying', 'selling'];
/** What asks other systems does so for everything at once. */
const AT_ONCE = { concurrency: 'unbounded' } as const;

const entitiesInAddress = {
  ...inMarket,
  entities: oneOf([...KIND_BY_PLURAL.keys()]),
};
/** For everything about one thing. */
export const entityInAddress = { ...entitiesInAddress, id: sourceId };

/** Asked before anybody reads what was sent. */
class MayCreate extends HttpApiMiddleware.Service<
  MayCreate,
  { requires: CurrentMarket | CurrentVisitor }
>()('marketplace/server/entities/MayCreate', { error: refusals }) {
  static readonly layer = Layer.succeed(MayCreate, (endpoint) =>
    Effect.gen(function* () {
      const { params } = yield* HttpRouter.RouteContext;
      const { access } = yield* openEntity(params['entities'] ?? '');
      yield* access.checkCreate;
      return yield* endpoint;
    }),
  );
}

const EntitiesApi = HttpApi.make('entities').add(
  HttpApiGroup.make('entities')
    .add(
      HttpApiEndpoint.get('list', '/:entities', {
        params: entitiesInAddress,
        query: listQueryWith({ ids: 8000 }),
        success: pageOf(anyItem),
        error: refusals,
      }).annotate(
        Does,
        'Searches the records of one kind, such as listings, orders, users, reviews, messages or events; `entities` in the address has all kinds. The query takes `text`, `sort` (a field, or `-field` for the highest first), `page`, `pageSize`, `side` (`buying` or `selling`) and `filter.<field>`, such as `filter.status: "open,sold"`, `filter.price: "100..500"` or `filter.createdAt: "2026-03-01.."`',
      ),
      HttpApiEndpoint.get('one', '/:entities/:id', {
        params: entityInAddress,
        success: anyItem,
        error: refusals,
      }).annotate(Does, 'One record, with all the person may see of it'),
      HttpApiEndpoint.post('create', '/:entities', {
        params: entitiesInAddress,
        payload: openFields,
        success: anyItem.pipe(HttpApiSchema.status(201)),
        error: refusals,
      })
        .annotate(
          Does,
          'Creates a record. Read another one of its kind first, to see its fields',
        )
        .annotate(BodyLimit, 200 * KB)
        .middleware(MayCreate),
      HttpApiEndpoint.put('change', '/:entities/:id', {
        params: entityInAddress,
        payload: openFields,
        success: anyItem,
        error: refusals,
      })
        .annotate(
          Does,
          'Changes fields of a record: a price, a status, the answer to a question or a review. Only send what changes; `null` empties a field',
        )
        .annotate(BodyLimit, 200 * KB),
      HttpApiEndpoint.delete('remove', '/:entities/:id', {
        params: entityInAddress,
        success: HttpApiSchema.NoContent,
        error: refusals,
      }).annotate(Does, 'Removes a record for good'),
    )
    .prefix('/api/markets/:market')
    .middleware(InMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  EntitiesApi,
  'entities',
  Effect.fnUntraced(function* (all) {
    const write = yield* makeEntityWriter;
    const checks = yield* ChangeChecks;
    return all
      .handle(
        'list',
        Effect.fnUntraced(function* ({ params, query }) {
          const { kind, access, visitor, data, facts, show } =
            yield* openEntity(params.entities);
          yield* access.checkRead;
          if (query['ids'] !== undefined) {
            const ids = query['ids'].split(',').slice(0, IDS_AT_ONCE);
            const items = yield* show(yield* data.find(kind, ids));
            const { length } = items;
            return { items, total: length, page: 1, pageSize: length };
          }
          const { side: wantedSide } = query;
          if (wantedSide && !SIDES.includes(wantedSide)) {
            return yield* new Unreadable({ message: "We can't read that" });
          }
          const {
            page = 1,
            pageSize = PAGE_SIZE,
            side,
            ...wanted
          } = fromQueryParams(query);
          if (side) yield* asSignedIn(visitor);
          const category = yield* data.catalogNameOf(
            wanted.filters?.['categoryId'],
          );
          const found = yield* data.all(kind, wanted, { ...facts, category });
          const visible = yield* Effect.filter(
            found,
            Effect.fnUntraced(function* (item) {
              return (
                (yield* access.canFind(item, wanted)) &&
                (!side || (yield* access.isOn(side, item)))
              );
            }),
            AT_ONCE,
          );
          const start = (page - 1) * pageSize;
          return {
            items: yield* show(visible.slice(start, start + pageSize)),
            total: visible.length,
            page,
            pageSize,
          };
        }),
      )
      .handle(
        'one',
        Effect.fnUntraced(function* ({ params }) {
          const { kind, access, data, show } = yield* openEntity(
            params.entities,
          );
          yield* access.checkRead;
          const item = yield* visibleItem(data, kind, params.id, access);
          const [shown] = yield* show([item]);
          return shown;
        }),
      )
      .handle(
        'create',
        Effect.fnUntraced(function* ({ params, payload }) {
          const { kind, access, visitor, market, data } = yield* openEntity(
            params.entities,
          );
          const seller = yield* sellerOf(data, listingIn(payload));
          const signed = yield* toSeller(
            data,
            kind,
            yield* withOwnMessages(access.sign(payload, seller), visitor),
            seller,
          );
          const draft = yield* checks.ask({
            market,
            kind,
            changes: signed,
            visitor,
          });
          if (kind === 'listing') yield* checkSelling(market, draft);
          const item = yield* write.create({ market, kind, visitor }, draft);
          return yield* access.show(item);
        }),
      )
      .handle(
        'change',
        Effect.fnUntraced(function* ({ params, payload }) {
          const { kind, access, visitor, market, data } = yield* openEntity(
            params.entities,
          );
          const before = yield* visibleItem(data, kind, params.id, access);
          const asked = withoutEmptied(payload);
          yield* access.checkChange(before, asked);
          const changes = yield* checks.ask({
            market,
            kind,
            before,
            changes: yield* withOwnMessages(
              access.clean(asked),
              visitor,
              before,
            ),
            visitor,
          });
          if (kind === 'listing') yield* checkSelling(market, changes, before);
          const item = yield* write.change(
            { market, kind, visitor },
            before,
            changes,
          );
          return yield* access.show(item);
        }),
      )
      .handle(
        'remove',
        Effect.fnUntraced(function* ({ params }) {
          const { kind, access, visitor, market, data } = yield* openEntity(
            params.entities,
          );
          const item = yield* visibleItem(data, kind, params.id, access);
          yield* access.checkChange(item, {});
          yield* checks.ask({ market, kind, before: item, visitor });
          yield* write.remove({ market, kind, visitor }, item);
        }),
      );
  }),
);

/** `/:entities` and `/:entities/:id`, the same for all of them. */
export const entityRoutes = routesOf(EntitiesApi).pipe(
  Layer.provide(handlers),
  Layer.provide(MayCreate.layer),
);

/** What an address is about, with what this visitor may do with it. */
export const openEntity = Effect.fnUntraced(function* (entities: string) {
  const kind = KIND_BY_PLURAL.get(entities);
  if (!kind) return yield* new NotFound();
  const visitor = yield* CurrentVisitor;
  const market = yield* CurrentMarket;
  const { data } = market;
  const { language } = yield* market.configuration;
  const access = entityAccess(
    ENTITY_RULES[kind],
    visitor,
    yield* makeLookup(data),
  );
  const show = Effect.fnUntraced(function* (items: readonly Item[]) {
    const shown = yield* showAll(access, items);
    if (kind !== 'category') return shown;
    const [categories, listings] = yield* Effect.all(
      [data.all('category'), visibleListings(data, visitor)],
      AT_ONCE,
    );
    return countListings(shown, categories, listings);
  });
  return { kind, access, visitor, market, data, facts: { language }, show };
});

/** A field somebody emptied arrives as `null`, and is one nobody filled in. */
const withoutEmptied = (changes: Body): Body =>
  Object.fromEntries(
    Object.entries(changes).map(([name, value]) => [name, value ?? undefined]),
  );

/** What there is for somebody who isn't signed in. */
export const publicListings = (data: MarketData) => visibleListings(data, {});

const visibleListings = Effect.fnUntraced(function* (
  data: MarketData,
  visitor: Visitor,
) {
  const { canSee } = entityAccess(
    ENTITY_RULES['listing'],
    visitor,
    yield* makeLookup(data),
  );
  return yield* Effect.filter(yield* data.all('listing'), canSee, AT_ONCE);
});

/** Somebody who may not see it hears the same as when it doesn't exist. */
export const visibleItem = Effect.fnUntraced(function* (
  data: MarketData,
  kind: string,
  id: string,
  access: EntityAccess,
) {
  const item = yield* data.findOne(kind, id);
  if (yield* access.canSee(item)) return item;
  return yield* new NotFound();
});

/** What a draft is about. An order is about whatever is on its first line. */
function listingIn(draft: Body): unknown {
  const lines = draft['lines'];
  const [first] = Array.isArray(lines) ? lines : [];
  return draft['listingId'] ?? (first as Body | undefined)?.['listingId'];
}

const sellerOf = Effect.fnUntraced(function* (
  data: MarketData,
  listingId: unknown,
) {
  if (typeof listingId !== 'string') return undefined;
  const listing = yield* data.findOne('listing', listingId);
  return listing['sellerId'] as string | undefined;
});

/** Who writes about a listing knows the shop, and not always the person behind it. */
const toSeller = Effect.fnUntraced(function* (
  data: MarketData,
  kind: string,
  draft: Body,
  sellerId: string | undefined,
) {
  if (kind !== 'conversation' || draft['withId'] || !sellerId) return draft;
  const [seller] = yield* data.find('seller', [sellerId]);
  return { ...draft, withId: seller?.['userId'] };
});

const showAll = Effect.fnUntraced(function* (
  access: EntityAccess,
  items: readonly Item[],
) {
  const visible = yield* Effect.filter(items, access.canSee, AT_ONCE);
  return yield* Effect.forEach(visible, access.show, AT_ONCE);
});
