import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  MARKETING_CAMPAIGN_KIND,
  MarketingCampaign,
  MarketingCampaignDraft,
  marketingCampaignProblem,
} from '@marketplace/entities/marketing-campaign/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { makeMarketingCampaigns } from './make-marketing-campaigns';

/** Marketing campaigns that live in memory. What people change stays until the server stops. */
export function createDemoMarketingCampaignSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<MarketingCampaign, MarketingCampaignDraft> {
  const demo = connection.market(market);

  const settle = (item: MarketingCampaign): MarketingCampaign => item;
  const table = demo.tableOf(
    MARKETING_CAMPAIGN_KIND,
    makeMarketingCampaigns,
    settle,
  );

  return demoSource<
    MarketingCampaign,
    MarketingCampaignDraft,
    MarketingCampaign
  >({
    kind: MARKETING_CAMPAIGN_KIND,
    table,
    begin: (draft, id) => ({
      status: 'draft',
      spent: demo.money(0),
      sent: 0,
      opened: 0,
      clicked: 0,
      ...draft,
      id,
    }),
    settle,
    problem: (after) => marketingCampaignProblem(after),
  });
}
