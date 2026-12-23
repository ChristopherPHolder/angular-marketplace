import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { MarketingCampaign } from './marketing-campaign';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_MARKETING_CAMPAIGN_SORT = '-startsAt';

/** The words one is found by. */
export function marketingCampaignWords(
  marketingCampaign: MarketingCampaign,
): string {
  return [
    marketingCampaign.name,
    marketingCampaign.subject,
    marketingCampaign.audience,
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectMarketingCampaigns(
  marketingCampaigns: readonly MarketingCampaign[],
  {
    text = '',
    sort = STANDARD_MARKETING_CAMPAIGN_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<MarketingCampaign> {
  const { items, total } = searchWithin(
    marketingCampaigns,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: marketingCampaignWords,
      values: (marketingCampaign) => ({ ...marketingCampaign }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
