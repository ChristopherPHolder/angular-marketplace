import { Effect } from 'effect';
import { CHANGE_TOPIC, LiveChange } from '@marketplace/core/realtime/util';
import {
  ENTITY_RULES,
  entityAccess,
  makeLookup,
} from '@marketplace/server/entities';
import { EntityChange } from '@marketplace/server/open-market';
import { LiveHub } from './live-hub';
import { sellerBehind } from './tell-people';

/** What a page about a listing shows, and others change while somebody looks at it. */
const SHOWN = ['listing', 'bid', 'question', 'review'];
/** What two people have together, by who made it. The seller is the other one. */
const BETWEEN: Readonly<Record<string, readonly string[]>> = {
  conversation: ['startedById', 'withId'],
  offer: ['buyerId'],
};

/**
 * Tells everybody in a market that something isn't what they see any more. Only
 * which one, and only what a visitor may see: a draft stays between its people.
 */
export const tellEverybody = Effect.fn('tellEverybody')(function* (
  change: EntityChange,
) {
  const { market, kind, item } = change;
  if (kind in BETWEEN) return yield* tellBoth(change);
  const hub = yield* LiveHub;
  if (!SHOWN.includes(kind) || !(yield* hub.isAnybodyIn(market.name))) return;
  const lookup = yield* makeLookup(market.data);
  const { canSee } = entityAccess(ENTITY_RULES[kind], {}, lookup);
  if (!(yield* canSee(item))) return;
  yield* hub.tellMarket(market.name, CHANGE_TOPIC, changeOf(kind, item));
});

/** Nobody else hears that these two talk, or about what. */
const tellBoth = Effect.fnUntraced(function* ({
  market,
  kind,
  item,
}: EntityChange) {
  const hub = yield* LiveHub;
  const people = new Set([
    ...BETWEEN[kind].map((field) => item[field]),
    yield* sellerBehind(market.data, item),
  ]);
  for (const id of people) {
    if (typeof id !== 'string') continue;
    yield* hub.send(id, market.name, CHANGE_TOPIC, changeOf(kind, item));
  }
});

function changeOf(kind: string, item: EntityChange['item']): LiveChange {
  const listingId = kind === 'listing' ? item.id : item['listingId'];
  return {
    kind,
    id: item.id,
    ...(typeof listingId === 'string' && { listingId }),
  };
}
