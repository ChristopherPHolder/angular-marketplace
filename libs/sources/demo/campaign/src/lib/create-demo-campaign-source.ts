import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Campaign,
  CAMPAIGN_KIND,
  CampaignDraft,
} from '@marketplace/entities/campaign/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { CampaignRecord, makeCampaigns } from './make-campaigns';

/** Campaigns that live in memory. What people change stays until the server stops. */
export function createDemoCampaignSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Campaign, CampaignDraft> {
  const demo = connection.market(market);

  const settle = (item: CampaignRecord): Campaign => ({
    ...item,
    advertiserName: demo.nameOf('seller', item.advertiserId),
    promotionName: item.promotionId
      ? demo.nameOf('promotion', item.promotionId)
      : undefined,
  });
  const table = demo.tableOf(CAMPAIGN_KIND, makeCampaigns, settle);

  return demoSource<Campaign, CampaignDraft, CampaignRecord>({
    kind: CAMPAIGN_KIND,
    table,
    begin: (draft, id) => ({
      status: 'draft',
      spent: demo.money(0),
      ...draft,
      id,
    }),
    settle,
  });
}
