import {
  priceFor,
  readPriceTerms,
  resolveSubject,
} from '@marketplace/core/configuration/util';
import type { OrderLine } from '@marketplace/entities/order/model';
import type { CheckChange } from '@marketplace/server/entities';
import { PersonalBook } from './personal-book';

/**
 * Takes the buyer's group price off a new order. Only here, where nobody can
 * change it: what a page shows is a promise, this is the price.
 */
export function groupPriceCheck(book: PersonalBook): CheckChange {
  return ({ market, before, changes, visitor }) => {
    const lines = changes?.['lines'] as readonly OrderLine[] | undefined;
    const buyer = visitor.user?.id;
    if (before || !buyer || !Array.isArray(lines)) return undefined;
    // Staff who place an order for somebody else don't pass on their terms.
    if ((changes?.['buyerId'] ?? buyer) !== buyer) return undefined;
    const terms = readPriceTerms(
      resolveSubject(
        book.layersFor(market.configuration.market, buyer),
        'prices',
      ).values,
    );
    if (!terms.percentOff) return undefined;
    return {
      ...changes,
      lines: lines.map((line) => ({
        ...line,
        price: priceFor(line.price, terms),
      })),
    };
  };
}
