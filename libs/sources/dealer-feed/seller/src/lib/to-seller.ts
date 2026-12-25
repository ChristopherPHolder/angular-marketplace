import { ourWord } from '@marketplace/core/sources/util';
import {
  DealerRow,
  fromOwnId,
  fromAddress,
  fromPiped,
  fromDigits,
  fromYesNo,
  fromDotted,
} from '@marketplace/sources/dealer-feed/connection';
import type { Seller } from '@marketplace/entities/seller/model';

/** What they call it. */
const STATUS_WORDS: Readonly<Record<Seller['status'], string>> = {
  pending: 'PENDING',
  active: 'OPEN',
  away: 'CLOSED_FOR_NOW',
  blocked: 'BLOCKED',
  closed: 'CLOSED',
};
const KIND_WORDS: Readonly<Record<Seller['kind'], string>> = {
  private: 'PRIVATE',
  professional: 'DEALER',
};

/** A dealer. As a seller of ours. */
export function toSeller(dealerRow: DealerRow): Seller {
  return {
    id: fromOwnId(dealerRow.id),
    status: ourWord(STATUS_WORDS, dealerRow.STATUS, 'pending'),
    name: dealerRow.DEALER_NAME,
    userId: dealerRow.CONTACT_NO,
    userName: dealerRow.CONTACT_NAME,
    kind: ourWord(KIND_WORDS, dealerRow.DEALER_TYPE, 'private'),
    logo: dealerRow.LOGO === null ? undefined : fromAddress(dealerRow.LOGO),
    cover: dealerRow.COVER === null ? undefined : fromAddress(dealerRow.COVER),
    about: dealerRow.TEXT ?? undefined,
    specialties: fromPiped(dealerRow.SERVICES),
    addressId: dealerRow.ADDRESS_NO ?? undefined,
    addressName: dealerRow.ADDRESS_TEXT ?? undefined,
    city: dealerRow.CITY,
    rating: fromDigits(dealerRow.STARS),
    reviews: fromDigits(dealerRow.STAR_COUNT),
    sales: fromDigits(dealerRow.SOLD),
    answersWithin: fromDigits(dealerRow.REPLY_HOURS),
    verified: fromYesNo(dealerRow.CHECKED),
    joinedAt: fromDotted(dealerRow.DEALER_SINCE),
  };
}
