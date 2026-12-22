import type { Client } from './client';
import { CLIENT_PACKAGE_OPTIONS, CLIENT_STATUSES } from './client-options';
import { moment, money, number, object, oneOf, picture, text } from './readers';

const read = object<Client>(
  {
    id: text,
    status: oneOf(CLIENT_STATUSES),
    name: text,
    contactName: text,
    contactEmail: text,
    country: text,
    package: oneOf(CLIENT_PACKAGE_OPTIONS),
    monthlyFee: money,
    markets: number,
    usage: number,
    signedAt: moment,
    renewsAt: moment,
  },
  {
    logo: picture,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readClient(value: unknown): Client | undefined {
  return read(value);
}
