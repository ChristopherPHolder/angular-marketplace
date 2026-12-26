import { Effect, Predicate } from 'effect';
import type { NewNotification } from '@marketplace/core/notifications/util';
import type { AreaMarket, MarketChange } from '@marketplace/server/plugins';

/** What nobody hears otherwise. The most usual news come from the market itself. */
export const tellAboutOrders = Effect.fn('tellAboutOrders')(function* (
  { kind, item, before, by }: MarketChange,
  market: AreaMarket,
) {
  const status = item['status'];
  if (!before || before['status'] === status) return;
  const tell = (personId: unknown, news: NewNotification) =>
    // Nobody needs to hear what they did themselves.
    Predicate.isString(personId) && personId !== by.user?.id
      ? market.people.tell(personId, news)
      : Effect.void;

  if (kind === 'order' && status === 'delivered')
    yield* tell(item['buyerId'], {
      topic: 'order.delivered',
      text: 'Your order is there. Is everything as it should be?',
      tone: 'success',
      detail: String(item['number']),
      link: `orders/history/order/${item.id}`,
    });
  if (kind !== 'claim') return;
  const seller = yield* sellerOf(market, item['orderId']);
  const forSeller = {
    link: `selling/returns-received/return-decision/${item.id}`,
    detail: String(item['orderName']),
  };
  if (status === 'waiting-for-seller' && before['status'] !== 'open')
    yield* tell(seller, {
      topic: 'claim.answered',
      text: 'Your buyer answered. It is your turn.',
      ...forSeller,
    });
  if (status === 'escalated') {
    const news: NewNotification = {
      topic: 'claim.escalated',
      text: 'We look into a claim ourselves now',
      tone: 'warning',
    };
    yield* tell(item['openedById'], {
      ...news,
      ...forSeller,
      link: `orders/claims/claim/${item.id}`,
    });
    yield* tell(seller, { ...news, ...forSeller });
  }
});

const sellerOf = Effect.fnUntraced(function* (
  { data }: AreaMarket,
  orderId: unknown,
) {
  const [order] = yield* data.find('order', [String(orderId)]);
  const [seller] = yield* data.find('seller', [String(order?.['sellerId'])]);
  return seller?.['userId'];
});
