import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';
import type {
  PartnerKind,
  PartnerLevel,
  PartnerStatus,
} from './partner-options';

/** One partner, whichever source it comes from. */
export interface Partner {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: PartnerStatus;
  readonly name: string;
  readonly logo?: Picture;
  readonly kind: PartnerKind;
  readonly level: PartnerLevel;
  readonly userId: string;
  readonly userName: string;
  readonly email?: string;
  readonly website?: string;
  readonly city: string;
  readonly country: string;
  readonly about: string;
  /** From 0 to 100. */
  readonly commission?: number;
  readonly orders?: number;
  readonly earned?: Money;
  readonly paid?: Money;
  readonly joinedAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type PartnerDraft = Omit<
  Partner,
  'id' | 'userName' | 'orders' | 'earned' | 'paid' | 'joinedAt' | 'status'
> & {
  /** Without it, a new one starts as `applied`. */
  readonly status?: PartnerStatus;
};
