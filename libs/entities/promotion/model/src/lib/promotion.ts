import type { Money } from '@marketplace/toolkit/money';
import type { PromotionKind, PromotionStatus } from './promotion-options';

/** One promotion, whichever source it comes from. */
export interface Promotion {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: PromotionStatus;
  readonly name: string;
  readonly sellerId?: string;
  readonly sellerName?: string;
  readonly code?: string;
  readonly kind: PromotionKind;
  /** From 0 to 100. */
  readonly percentage?: number;
  readonly amount?: Money;
  readonly minimum?: Money;
  readonly terms?: string;
  readonly used: number;
  readonly limit?: number;
  readonly startsAt: string;
  readonly endsAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type PromotionDraft = Omit<
  Promotion,
  'id' | 'sellerName' | 'used' | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: PromotionStatus;
};
