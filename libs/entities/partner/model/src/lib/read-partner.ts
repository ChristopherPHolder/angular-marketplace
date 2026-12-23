import type { Partner } from './partner';
import {
  PARTNER_KIND_OPTIONS,
  PARTNER_LEVEL_OPTIONS,
  PARTNER_STATUSES,
} from './partner-options';
import { moment, money, number, object, oneOf, picture, text } from './readers';

const read = object<Partner>(
  {
    id: text,
    status: oneOf(PARTNER_STATUSES),
    name: text,
    kind: oneOf(PARTNER_KIND_OPTIONS),
    level: oneOf(PARTNER_LEVEL_OPTIONS),
    userId: text,
    userName: text,
    email: text,
    city: text,
    country: text,
    about: text,
    commission: number,
    orders: number,
    earned: money,
    paid: money,
    joinedAt: moment,
  },
  {
    logo: picture,
    website: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readPartner(value: unknown): Partner | undefined {
  return read(value);
}
