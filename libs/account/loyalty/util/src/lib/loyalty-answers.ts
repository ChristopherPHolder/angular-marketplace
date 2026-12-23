import type { Ledger } from './ledger';
import type { LoyaltyProgram } from '@marketplace/core/configuration/util';
import type { Membership } from './membership';

/** Everything about the points of somebody, as the backend says it. */
export interface LoyaltyAnswer {
  readonly rules: LoyaltyProgram;
  readonly membership: Membership;
  readonly ledger: Ledger;
  readonly vouchers: readonly RewardVoucher[];
}

/** What somebody got for their points, to use at the checkout. */
export interface RewardVoucher {
  readonly rewardId: string;
  readonly name: string;
  readonly code: string;
  readonly at: string;
}
