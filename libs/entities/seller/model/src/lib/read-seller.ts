import type { Seller } from './seller';
import { SELLER_KIND_OPTIONS, SELLER_STATUSES } from './seller-options';
import {
  flag,
  listOf,
  moment,
  number,
  object,
  oneOf,
  picture,
  text,
} from './readers';

const read = object<Seller>(
  {
    id: text,
    status: oneOf(SELLER_STATUSES),
    name: text,
    userId: text,
    userName: text,
    kind: oneOf(SELLER_KIND_OPTIONS),
    specialties: listOf(text),
    city: text,
    rating: number,
    reviews: number,
    sales: number,
    answersWithin: number,
    verified: flag,
    joinedAt: moment,
  },
  {
    logo: picture,
    cover: picture,
    about: text,
    featuredIds: listOf(text),
    legalName: text,
    registrationNumber: text,
    contactEmail: text,
    contactPhone: text,
    contactByChat: flag,
    addressId: text,
    addressName: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readSeller(value: unknown): Seller | undefined {
  return read(value);
}
