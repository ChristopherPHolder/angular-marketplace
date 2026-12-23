import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';
import type {
  MarketingCampaignChannel,
  MarketingCampaignStatus,
} from './marketing-campaign-options';

/** One marketing campaign, whichever source it comes from. */
export interface MarketingCampaign {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: MarketingCampaignStatus;
  readonly name: string;
  readonly channel: MarketingCampaignChannel;
  readonly subject: string;
  readonly message: string;
  readonly picture?: Picture;
  readonly audience: string;
  readonly budget: Money;
  readonly spent: Money;
  readonly sent: number;
  readonly opened: number;
  readonly clicked: number;
  readonly startsAt: string;
  readonly endsAt?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type MarketingCampaignDraft = Omit<
  MarketingCampaign,
  'id' | 'spent' | 'sent' | 'opened' | 'clicked' | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: MarketingCampaignStatus;
};
