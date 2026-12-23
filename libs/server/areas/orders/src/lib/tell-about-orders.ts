import type { NewNotification } from '@marketplace/core/notifications/util';
import type { AreaMarket, MarketChange } from '@marketplace/server/plugins';

/** What nobody hears otherwise. The most usual news come from the market itself. */
export async function tellAboutOrders(
  { kind, item, before, by }: MarketChange,
  market: AreaMarket,
): Promise<void> {
  const status = item['status'];
  if (!before || before['status'] === status) return;
  const tell = async (personId: unknown, news: NewNotification) => {
    // Nobody needs to hear what they did themselves.
    if (typeof personId !== 'string' || personId === by.user?.id) return;
    await market.people.tell(personId, news);
  };

  if (kind === 'order' && status === 'delivered')
    await tell(item['buyerId'], {
      topic: 'order.delivered',
      text: 'Your order is there. Is everything as it should be?',
      tone: 'success',
    });
  if (kind !== 'claim') return;
  const seller = await sellerOf(market, item['orderId']);
  if (status === 'waiting-for-seller' && before['status'] !== 'open')
    await tell(seller, {
      topic: 'claim.answered',
      text: 'Your buyer answered. It is your turn.',
    });
  if (status === 'escalated') {
    const news: NewNotification = {
      topic: 'claim.escalated',
      text: 'We look into a claim ourselves now',
      tone: 'warning',
    };
    await tell(item['openedById'], news);
    await tell(seller, news);
  }
}

async function sellerOf(
  { data }: AreaMarket,
  orderId: unknown,
): Promise<unknown> {
  const [order] = await data.find('order', [String(orderId)]);
  const [seller] = await data.find('seller', [String(order?.['sellerId'])]);
  return seller?.['userId'];
}
