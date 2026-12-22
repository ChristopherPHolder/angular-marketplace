import type { Market } from './market';
import { MARKET_STATUSES } from './market-options';
import {
  listOf,
  moment,
  number,
  object,
  oneOf,
  picture,
  text,
} from './readers';

const read = object<Market>(
  {
    id: text,
    status: oneOf(MARKET_STATUSES),
    name: text,
    clientId: text,
    clientName: text,
    address: text,
    country: text,
    language: text,
    currency: text,
    blueprint: text,
    modules: listOf(text),
    listings: number,
    version: number,
  },
  {
    logo: picture,
    claim: text,
    publishedAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readMarket(value: unknown): Market | undefined {
  return read(value);
}
