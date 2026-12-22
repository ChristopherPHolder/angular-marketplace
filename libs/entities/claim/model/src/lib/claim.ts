import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';
import type { ClaimReason, ClaimStatus, ClaimWish } from './claim-options';

/** One claim, whichever source it comes from. */
export interface Claim {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: ClaimStatus;
  readonly subject: string;
  readonly description: string;
  readonly reason: ClaimReason;
  readonly wish: ClaimWish;
  readonly orderId: string;
  readonly orderName: string;
  readonly openedById: string;
  readonly openedByName: string;
  readonly amount: Money;
  readonly evidence: readonly Picture[];
  readonly decision?: string;
  readonly openedAt: string;
  readonly answerBy: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type ClaimDraft = Omit<
  Claim,
  'id' | 'orderName' | 'openedByName' | 'openedAt' | 'status'
> & {
  /** Without it, a new one starts as `open`. */
  readonly status?: ClaimStatus;
};
