import { Effect } from 'effect';
import { Body, Item } from '@marketplace/server/http';
import { OpenMarket, EntityChanges } from '@marketplace/server/open-market';
import { Visitor } from '@marketplace/server/session';
import { entityAccess } from './entity-access';
import { makeLookup } from './entity-lookup';
import { ENTITY_RULES } from './entity-rules';

/** Who writes what kind of thing, and where. */
export interface Writing {
  readonly market: OpenMarket;
  readonly kind: string;
  readonly visitor: Visitor;
}

/** On whose side they stand, for the history. Nobody's, when a kind has no rules. */
const sideOf = Effect.fnUntraced(function* (
  { market, kind, visitor }: Writing,
  item: Item,
) {
  const rules = ENTITY_RULES[kind];
  if (!rules) return undefined;
  const lookup = yield* makeLookup(market.data);
  return yield* entityAccess(rules, visitor, lookup).sideOf(item);
});

/**
 * Every write is in the history, and whoever it concerns hears about it. Whether
 * somebody may is up to the caller. Once it began it goes on to its end: a
 * browser that is closed halfway would leave something nobody knows about.
 */
export const makeEntityWriter = Effect.map(EntityChanges, ({ announce }) => ({
  create: Effect.fn('createEntity')(function* (writing: Writing, draft: Body) {
    const { market, kind, visitor } = writing;
    const { language } = yield* market.configuration;
    const category = yield* market.data.catalogNameOf(draft['categoryId']);
    const item = yield* market.data.create(kind, draft, { language, category });
    const side = yield* sideOf(writing, item);
    yield* market.history.created({ kind, item, visitor, side });
    yield* announce({ market, kind, item, visitor });
    return item;
  }, Effect.uninterruptible),
  change: Effect.fn('changeEntity')(function* (
    writing: Writing,
    before: Item,
    changes: Body,
  ) {
    const { market, kind, visitor } = writing;
    const item = yield* market.data.change(kind, before.id, changes);
    const side = yield* sideOf(writing, before);
    yield* market.history.changed({ kind, item, visitor, side }, before);
    yield* announce({ market, kind, item, before, visitor });
    return item;
  }, Effect.uninterruptible),
  /** Nobody hears about this one: there is nothing left to look at. */
  remove: Effect.fn('removeEntity')(function* (writing: Writing, item: Item) {
    const { market, kind, visitor } = writing;
    yield* market.data.remove(kind, item.id);
    const side = yield* sideOf(writing, item);
    yield* market.history.removed({ kind, item, visitor, side });
  }, Effect.uninterruptible),
}));
