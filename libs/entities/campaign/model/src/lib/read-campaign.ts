import type { Campaign } from './campaign';
import {
  CAMPAIGN_GOAL_OPTIONS,
  CAMPAIGN_PLACEMENT_OPTIONS,
  CAMPAIGN_STATUSES,
} from './campaign-options';
import {
  listOf,
  moment,
  money,
  number,
  object,
  oneOf,
  picture,
  text,
} from './readers';

const read = object<Campaign>(
  {
    id: text,
    status: oneOf(CAMPAIGN_STATUSES),
    name: text,
    advertiserId: text,
    advertiserName: text,
    goal: oneOf(CAMPAIGN_GOAL_OPTIONS),
    placement: oneOf(CAMPAIGN_PLACEMENT_OPTIONS),
    listingIds: listOf(text),
    audience: text,
    budget: money,
    spent: money,
    impressions: number,
    clicks: number,
    sales: number,
    startsAt: moment,
  },
  {
    promotionId: text,
    promotionName: text,
    picture: picture,
    endsAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readCampaign(value: unknown): Campaign | undefined {
  return read(value);
}
