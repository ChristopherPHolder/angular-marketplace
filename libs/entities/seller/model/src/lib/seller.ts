import type { Picture } from '@marketplace/core/media/util';
import type { SellerKind, SellerStatus } from './seller-options';

/** One seller, whichever source it comes from. */
export interface Seller {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: SellerStatus;
  readonly name: string;
  readonly userId: string;
  readonly userName: string;
  readonly kind: SellerKind;
  readonly logo?: Picture;
  readonly cover?: Picture;
  readonly about?: string;
  readonly specialties: readonly string[];
  readonly featuredIds?: readonly string[];
  readonly legalName?: string;
  readonly registrationNumber?: string;
  readonly contactEmail?: string;
  readonly contactPhone?: string;
  /** Whether that phone takes chats, such as WhatsApp. Yes, when nobody said. */
  readonly contactByChat?: boolean;
  readonly addressId?: string;
  readonly addressName?: string;
  readonly city: string;
  readonly rating: number;
  readonly reviews: number;
  readonly sales: number;
  /** In hours. */
  readonly answersWithin: number;
  readonly verified: boolean;
  readonly joinedAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type SellerDraft = Omit<
  Seller,
  | 'id'
  | 'userName'
  | 'addressName'
  | 'rating'
  | 'reviews'
  | 'sales'
  | 'answersWithin'
  | 'verified'
  | 'joinedAt'
  | 'status'
> & {
  /** Without it, a new one starts as `pending`. */
  readonly status?: SellerStatus;
};
