import { Effect } from 'effect';
import { AreaMarket, MarketChange } from '@marketplace/server/plugins';

/** Whoever asked for a shop runs it as soon as the market let it in, and hears about it. */
export const openShop = Effect.fn('openShop')(function* (
  { kind, item, before }: MarketChange,
  { people }: AreaMarket,
) {
  if (kind !== 'seller' || !before || before['status'] === item['status']) {
    return;
  }
  const { name, userId, status } = item;
  if (typeof userId !== 'string') return;
  if (status === 'active' && before['status'] === 'pending') {
    const shop = { id: item.id, name: String(name), ownerId: userId };
    yield* people.companies?.open?.(shop) ?? Effect.void;
    yield* people.tell(userId, {
      topic: 'shop.opened',
      text: 'Your shop {shop} is open. Go to “Start selling” to work for it.',
      values: { shop: String(name) },
      tone: 'success',
      link: 'selling/onboarding',
    });
  }
  if (status === 'blocked') {
    yield* people.tell(userId, {
      topic: 'shop.blocked',
      text: 'We closed your shop {shop}. Write to us if you think that is wrong.',
      values: { shop: String(name) },
      tone: 'danger',
    });
  }
});

/** What the market looked at before it said “checked by us”. */
const CHECKED = ['kind', 'legalName', 'registrationNumber'];

/** A business that gives another name was not checked under that one. */
export const checkBusinessAgain = Effect.fn('checkBusinessAgain')(function* (
  { kind, item, before, by }: MarketChange,
  { data }: AreaMarket,
) {
  if (kind !== 'seller' || !before || item['verified'] !== true) return;
  const isOwn = by.sellerId === item.id || by.user?.id === item['userId'];
  if (isOwn && CHECKED.some((field) => before[field] !== item[field])) {
    yield* data.change('seller', item.id, { verified: false }, by);
  }
});
