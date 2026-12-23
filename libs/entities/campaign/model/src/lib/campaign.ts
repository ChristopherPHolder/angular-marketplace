import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';
import type {
  CampaignGoal,
  CampaignPlacement,
  CampaignStatus,
} from './campaign-options';

/** One campaign, whichever source it comes from. */
export interface Campaign {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: CampaignStatus;
  readonly name: string;
  readonly advertiserId: string;
  readonly advertiserName: string;
  readonly goal: CampaignGoal;
  readonly placement: CampaignPlacement;
  readonly listingIds: readonly string[];
  readonly promotionId?: string;
  readonly promotionName?: string;
  readonly picture?: Picture;
  readonly audience: string;
  readonly budget?: Money;
  readonly spent?: Money;
  readonly impressions?: number;
  readonly clicks?: number;
  readonly sales?: number;
  readonly startsAt: string;
  readonly endsAt?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type CampaignDraft = Omit<
  Campaign,
  | 'id'
  | 'advertiserName'
  | 'promotionName'
  | 'spent'
  | 'impressions'
  | 'clicks'
  | 'sales'
  | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: CampaignStatus;
};
