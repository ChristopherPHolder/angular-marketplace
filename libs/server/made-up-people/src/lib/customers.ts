import { DateTime, Effect } from 'effect';
import type { Listing } from '@marketplace/entities/listing/model';
import type { Item, OpenMarket } from '@marketplace/server/open-market';
import { roundPrice } from './round-prices';
import type { Stage } from './stage';
import { type Language } from './understand';
import { BUYER_ASKS, fill } from './words';

/** After that, whoever tries the demo has seen how it works. */
const VISITS = 4;
const OFFER_STANDS = { days: 3 };

/** They come by while a seller is signed in: one has a question, the next one makes an offer. */
export function makeCustomers(stage: Stage) {
  const visits = new Map<string, number>();

  const ask = Effect.fnUntraced(function* (
    market: OpenMarket,
    seller: Item,
    customer: Item,
    listing: Listing,
    visit: number,
  ) {
    const language = (yield* market.configuration).language as Language;
    const question = BUYER_ASKS[visit % BUYER_ASKS.length];
    const authorName = String(customer['name']);
    yield* stage.create(
      market,
      'conversation',
      {
        subject: listing.title,
        kind: 'private',
        startedById: customer.id,
        withId: seller['userId'],
        listingId: listing.id,
        unread: 1,
        messages: [
          {
            id: '1',
            authorId: customer.id,
            authorName,
            text: fill(question, question[language] ? language : 'en'),
            sentAt: DateTime.formatIso(yield* DateTime.now),
          },
        ],
      },
      customer,
    );
  });

  const offer = Effect.fnUntraced(function* (
    market: OpenMarket,
    seller: Item,
    customer: Item,
    { id, price }: Listing,
  ) {
    const share = yield* stage.between(0.7, 0.9);
    const now = yield* DateTime.now;
    yield* stage.create(
      market,
      'offer',
      {
        listingId: id,
        buyerId: customer.id,
        sellerId: seller.id,
        amount: roundPrice({ ...price, amount: price.amount * share }),
        expiresAt: DateTime.formatIso(DateTime.add(now, OFFER_STANDS)),
      },
      customer,
    );
  });

  const come = Effect.fnUntraced(function* (
    market: OpenMarket,
    seller: Item,
    visit: number,
  ) {
    const customer = yield* stage.somebody(market, [seller['userId']]);
    const listings = (yield* market.data.all('listing', {
      filters: { sellerId: seller.id, status: 'live' },
    })) as readonly unknown[] as readonly Listing[];
    if (!customer) return;
    const negotiable = listings.filter(({ saleMode }) => saleMode === 'offers');
    const wanted = yield* stage.pick(visit % 2 ? negotiable : listings);
    if (!wanted) return;
    if (visit % 2) yield* offer(market, seller, customer, wanted);
    else yield* ask(market, seller, customer, wanted, visit);
  });

  return {
    visit: Effect.fnUntraced(function* (market: OpenMarket) {
      const { name } = market;
      for (const personId of yield* stage.hub.peopleIn(name)) {
        const key = `customers of ${personId} in ${name}`;
        const before = visits.get(key) ?? 0;
        if (before >= VISITS || (yield* stage.isPlanned(key))) continue;
        const [seller] = yield* market.data.all('seller', {
          filters: { userId: personId },
        });
        if (!seller) {
          visits.set(key, VISITS);
          continue;
        }
        const [soonest, latest] = before ? [70, 140] : [20, 35];
        yield* stage.later(
          key,
          yield* stage.between(soonest, latest),
          Effect.gen(function* () {
            if (!(yield* stage.hub.countFor(personId, name))) return;
            visits.set(key, before + 1);
            yield* come(market, seller, before);
          }),
        );
      }
    }),
  };
}
