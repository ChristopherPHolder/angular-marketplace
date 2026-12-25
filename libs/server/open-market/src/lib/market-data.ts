import { Duration, Effect } from 'effect';
import { ListRequest } from '@marketplace/core/api/util';
import {
  Combined,
  SourceDefinition,
  SourceRegistry,
  combine,
} from '@marketplace/server/sources';
import {
  DataSource,
  SourceError,
  SourceFacts,
  SourceRoutes,
  chooseSource,
} from '@marketplace/core/sources/util';
import { Body, Item, NotFound, Unavailable } from '@marketplace/server/http';
import { familyOf } from './category-tree';

export type ItemSource = DataSource<Item, Body>;

/** More than any demo has. A real shop would ask its index instead. */
const MOST = 2000;
const PAGE = 100;

/** Everything one market knows, wherever it comes from. */
export interface MarketData {
  /** Who answers questions that aren't about one kind of thing, such as a search. */
  service<Contract>(kind: string, facts?: SourceFacts): Contract | undefined;
  /** From every source of this market together, and in one order. */
  all(
    kind: string,
    request?: ListRequest,
    facts?: SourceFacts,
  ): Effect.Effect<readonly Item[]>;
  /**
   * The entry in the market's catalog that a category is about, such as
   * `tractor`. That is how a market names it when it takes it from another source.
   */
  catalogNameOf(categoryId: unknown): Effect.Effect<string | undefined>;
  /** In the order asked for. What doesn't exist, or nobody answers for, is left out. */
  find(kind: string, ids: readonly string[]): Effect.Effect<readonly Item[]>;
  findOne(
    kind: string,
    id: string,
  ): Effect.Effect<Item, NotFound | Unavailable>;
  create(
    kind: string,
    draft: Body,
    facts?: SourceFacts,
  ): Effect.Effect<Item, SourceError>;
  /** Only the source something came from can change it. */
  change(
    kind: string,
    sourceId: string,
    changes: Body,
  ): Effect.Effect<Item, SourceError>;
  remove(kind: string, sourceId: string): Effect.Effect<void, SourceError>;
}

export const makeMarketData = (
  definitions: readonly SourceDefinition[],
  allRoutes: SourceRoutes,
  { timeout }: { readonly timeout?: Duration.Input } = {},
): Effect.Effect<MarketData> =>
  Effect.sync(() => {
    const registry = new SourceRegistry(definitions, { timeout });
    /** What was seen last, for when a source doesn't answer. */
    const lastKnown = new Map<string, Item>();
    const routesOf = (kind: string) => allRoutes[kind] ?? [];

    const remember =
      (kind: string) =>
      ({ items }: Combined<Item>) =>
        Effect.sync(() => {
          for (const item of items) lastKnown.set(`${kind} ${item.id}`, item);
        });

    const knownFrom = (kind: string, source: string) => {
      const start = `${kind} ${source}:`;
      const known = [...lastKnown]
        .filter(([key]) => key.startsWith(start))
        .map(([, item]) => item);
      return known.length ? known : undefined;
    };

    const sourcesOf = (kind: string, facts: SourceFacts) => {
      const possible = routesOf(kind).filter(({ for: wanted = {} }) =>
        Object.entries(wanted).every(([fact, value]) => {
          const given = facts[fact as keyof SourceFacts];
          // Without a category, the answer can come from any of them.
          return given === undefined || given === value;
        }),
      );
      const first = facts.category ? possible.slice(0, 1) : possible;
      return [...new Set(first.map(({ use }) => use))];
    };

    const everyPage = Effect.fnUntraced(function* (
      kind: string,
      source: string,
      request: ListRequest,
    ) {
      const { implementation } = registry.choose<ItemSource>(kind, {
        [kind]: [{ use: source }],
      });
      const items: Item[] = [];
      for (let page = 1; ; page++) {
        const answer = yield* implementation.list({
          ...request,
          page,
          pageSize: PAGE,
        });
        items.push(...answer.items);
        const wanted = Math.min(answer.total, MOST);
        if (!answer.items.length || items.length >= wanted) return items;
      }
    });

    /**
     * A system can know more than it is asked for here. If tractors come from
     * the dealers, their trailers and other people's tractors stay out.
     */
    const withoutForeign = Effect.fnUntraced(function* (
      kind: string,
      items: readonly Item[],
      facts: SourceFacts,
    ) {
      const routes = routesOf(kind);
      if (facts.category || !routes.some((route) => route.for?.category)) {
        return items;
      }
      const names = new Map(
        (yield* all('category')).map((one) => [one.id, catalogName(one)]),
      );
      return items.filter((item) => {
        const category = names.get(item['categoryId'] as string);
        // Nobody can say where it belongs, so it isn't in the wrong place either.
        if (!category) return true;
        const source = chooseSource(routes, { ...facts, category });
        return item.id.startsWith(`${source}:`);
      });
    });

    const all: MarketData['all'] = Effect.fn('MarketData.all')(function* (
      kind,
      request = {},
      facts = {},
    ) {
      yield* Effect.annotateCurrentSpan({ kind });
      const { categoryId, ...filters } = request.filters ?? {};
      if (kind === 'listing' && categoryId) {
        // Sources only compare. They don't know what is below a category.
        const family = familyOf(yield* all('category'), categoryId);
        if (family.size > 1) {
          const found = yield* all(kind, { ...request, filters }, facts);
          return found.filter((item) =>
            family.has(item['categoryId'] as string),
          );
        }
      }
      const sources = sourcesOf(kind, facts);
      const answer = yield* combine(
        sources.map((source) => ({
          source,
          load: everyPage(kind, source, request),
          lastKnown: () => knownFrom(kind, source),
        })),
        { kind },
      ).pipe(Effect.tap(remember(kind)));
      const items = yield* withoutForeign(kind, answer.items, facts);
      return request.sort && sources.length > 1
        ? sortItems(items, request.sort)
        : items;
    });

    const load = (kind: string, ids: readonly string[]) =>
      registry
        .loadMany<ItemSource, Item>(
          kind,
          ids.filter((id) => {
            const source = id.slice(0, id.indexOf(':'));
            return routesOf(kind).some(({ use }) => use === source);
          }),
          (source, ownIds) => source.find(ownIds),
          (id) => lastKnown.get(`${kind} ${id}`),
        )
        .pipe(
          Effect.tap(remember(kind)),
          Effect.withSpan('MarketData.find', { attributes: { kind } }),
        );

    const find = (kind: string, ids: readonly string[]) =>
      Effect.map(load(kind, ids), ({ items }) => items);

    return {
      service: <Contract>(kind: string, facts?: SourceFacts) =>
        allRoutes[kind]
          ? registry.choose<Contract>(kind, allRoutes, facts).implementation
          : undefined,
      all,
      catalogNameOf: Effect.fnUntraced(function* (categoryId) {
        if (typeof categoryId !== 'string') return undefined;
        const [category] = yield* find('category', [categoryId]);
        return category && catalogName(category);
      }),
      find,
      findOne: Effect.fnUntraced(function* (kind, id) {
        const {
          items: [item],
          missing,
        } = yield* load(kind, [id]);
        if (item) return item;
        // Not the same: with one of them it helps to come back later.
        return yield* missing.length
          ? new Unavailable({ message: "We can't reach this right now" })
          : new NotFound();
      }),
      create: Effect.fn('MarketData.create')(function* (kind, draft, facts) {
        yield* Effect.annotateCurrentSpan({ kind });
        const found = registry.choose<ItemSource>(kind, allRoutes, facts);
        return yield* found.implementation.create(draft);
      }),
      change: Effect.fn('MarketData.change')(
        function* (kind, sourceId, changes) {
          yield* Effect.annotateCurrentSpan({ kind });
          const owner = registry.owner<ItemSource>(kind, sourceId);
          return yield* owner.implementation.change(owner.id, changes);
        },
      ),
      remove: Effect.fn('MarketData.remove')(function* (kind, sourceId) {
        yield* Effect.annotateCurrentSpan({ kind });
        const owner = registry.owner<ItemSource>(kind, sourceId);
        yield* owner.implementation.remove(owner.id);
        lastKnown.delete(`${kind} ${sourceId}`);
      }),
    };
  });

/** Nothing for a category that mixes several of them. */
function catalogName({ types }: Item): string | undefined {
  return Array.isArray(types) && types.length === 1 ? types[0] : undefined;
}

/** By a field, or by `-field` for the highest first. */
export function sortItems(items: readonly Item[], sort: string): Item[] {
  const field = sort.replace(/^-/, '');
  const direction = sort.startsWith('-') ? -1 : 1;
  return items.toSorted(
    (a, b) => direction * compare(valueOf(a[field]), valueOf(b[field])),
  );
}

/** Such as the amount of a price. */
function valueOf(value: unknown): string | number {
  if (typeof value === 'number' || typeof value === 'string') return value;
  const amount = (value as { amount?: unknown } | null | undefined)?.amount;
  return typeof amount === 'number' ? amount : '';
}

function compare(a: string | number, b: string | number): number {
  return typeof a === 'number' && typeof b === 'number'
    ? a - b
    : String(a).localeCompare(String(b));
}
