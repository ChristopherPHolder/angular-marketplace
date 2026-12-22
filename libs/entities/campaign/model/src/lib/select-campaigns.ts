import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Campaign } from './campaign';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_CAMPAIGN_SORT = '-startsAt';

/** The words one is found by. */
export function campaignWords(campaign: Campaign): string {
  return [campaign.name, campaign.advertiserName, campaign.audience]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectCampaigns(
  campaigns: readonly Campaign[],
  {
    text = '',
    sort = STANDARD_CAMPAIGN_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Campaign> {
  const { items, total } = searchWithin(
    campaigns,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: campaignWords, values: (campaign) => ({ ...campaign }), pageSize },
  );
  return { items, total, page, pageSize };
}
