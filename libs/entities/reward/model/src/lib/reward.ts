import type { Picture } from '@marketplace/core/media/util';
import type { RewardKind, RewardStatus } from './reward-options';

/** One reward, whichever source it comes from. */
export interface Reward {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: RewardStatus;
  readonly title: string;
  readonly description?: string;
  readonly points: number;
  readonly picture?: Picture;
  readonly kind: RewardKind;
  readonly stock: number;
  readonly redeemed: number;
  readonly endsAt?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type RewardDraft = Omit<Reward, 'id' | 'redeemed' | 'status'> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: RewardStatus;
};
