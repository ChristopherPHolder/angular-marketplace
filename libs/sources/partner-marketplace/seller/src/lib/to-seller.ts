import { ourWord } from '@marketplace/core/sources/util';
import {
  PartnerShop,
  fromOwnId,
  fromAddress,
  fromMillis,
} from '@marketplace/sources/partner-marketplace/connection';
import type { Seller } from '@marketplace/entities/seller/model';

/** What they call it. */
const STATUS_WORDS: Readonly<Record<Seller['status'], string>> = {
  pending: 'new',
  active: 'open',
  away: 'onHoliday',
  blocked: 'blocked',
  closed: 'closed',
};
const KIND_WORDS: Readonly<Record<Seller['kind'], string>> = {
  private: 'private',
  professional: 'business',
};

/** Somebody who sells on their side. As a seller of ours. */
export function toSeller(partnerShop: PartnerShop): Seller {
  return {
    id: fromOwnId(partnerShop.id),
    status: ourWord(STATUS_WORDS, partnerShop.status, 'pending'),
    name: partnerShop.name,
    userId: partnerShop.ownerRef,
    userName: partnerShop.ownerName,
    kind: ourWord(KIND_WORDS, partnerShop.shopType, 'private'),
    logo:
      partnerShop.logoUrl === null
        ? undefined
        : fromAddress(partnerShop.logoUrl),
    cover:
      partnerShop.coverUrl === null
        ? undefined
        : fromAddress(partnerShop.coverUrl),
    about: partnerShop.story ?? undefined,
    specialties: partnerShop.strengths,
    addressId: partnerShop.addressRef ?? undefined,
    addressName: partnerShop.addressText ?? undefined,
    city: partnerShop.town,
    rating: partnerShop.stars,
    reviews: partnerShop.starCount,
    sales: partnerShop.soldCount,
    answersWithin: partnerShop.replyHours,
    verified: partnerShop.checked,
    joinedAt: fromMillis(partnerShop.since),
  };
}
