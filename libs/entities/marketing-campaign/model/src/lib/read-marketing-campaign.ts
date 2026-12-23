import type { MarketingCampaign } from './marketing-campaign';
import {
  MARKETING_CAMPAIGN_CHANNEL_OPTIONS,
  MARKETING_CAMPAIGN_STATUSES,
} from './marketing-campaign-options';
import { moment, money, number, object, oneOf, picture, text } from './readers';

const read = object<MarketingCampaign>(
  {
    id: text,
    status: oneOf(MARKETING_CAMPAIGN_STATUSES),
    name: text,
    channel: oneOf(MARKETING_CAMPAIGN_CHANNEL_OPTIONS),
    subject: text,
    message: text,
    audience: text,
    budget: money,
    spent: money,
    sent: number,
    opened: number,
    clicked: number,
    startsAt: moment,
  },
  {
    picture: picture,
    endsAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readMarketingCampaign(
  value: unknown,
): MarketingCampaign | undefined {
  return read(value);
}
