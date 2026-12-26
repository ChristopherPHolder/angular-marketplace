import { Effect, Layer } from 'effect';
import {
  priceFor,
  readPriceTerms,
  resolveSubject,
} from '@marketplace/core/configuration/util';
import type { OrderLine } from '@marketplace/entities/order/model';
import { ChangeChecks, ChangeWish } from '@marketplace/server/open-market';
import { PersonalBook } from './personal-book';

/**
 * Takes the buyer's group price off a new order. Only here, where nobody can
 * change it: what a page shows is a promise, this is the price.
 */
export const groupPriceCheck = Effect.map(PersonalBook, (book) =>
  Effect.fnUntraced(function* ({
    market,
    before,
    changes,
    visitor,
  }: ChangeWish) {
    const lines = changes?.['lines'] as readonly OrderLine[] | undefined;
    const buyer = visitor.user?.id;
    if (before || !buyer || !Array.isArray(lines)) return undefined;
    // Staff who place an order for somebody else don't pass on their terms.
    if ((changes?.['buyerId'] ?? buyer) !== buyer) return undefined;
    const layers = yield* book.layersFor(market.name, buyer);
    const terms = readPriceTerms(resolveSubject(layers, 'prices').values);
    if (!terms.percentOff) return undefined;
    return {
      ...changes,
      lines: lines.map((line: OrderLine) => ({
        ...line,
        price: priceFor(line.price, terms),
      })),
    };
  }),
);

/** Asked before every order, in all markets. */
export const groupPrices = Layer.effectDiscard(
  Effect.gen(function* () {
    const checks = yield* ChangeChecks;
    yield* checks.add('order', yield* groupPriceCheck);
  }),
);
