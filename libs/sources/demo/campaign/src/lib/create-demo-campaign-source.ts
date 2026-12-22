import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { CampaignSource } from '@marketplace/entities/campaign/contract';
import {
  Campaign,
  CampaignDraft,
  canCampaignBecome,
  campaignTitle,
  selectCampaigns,
} from '@marketplace/entities/campaign/model';

import { CampaignRecord, makeCampaigns } from './make-campaigns';

/** Campaigns that live in memory. What people change stays until the server stops. */
export function createDemoCampaignSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): CampaignSource {
  const demo = connection.market(market);

  const settle = (item: CampaignRecord): Campaign => ({
    ...item,
    advertiserName: demo.nameOf('seller', item.advertiserId),
    promotionName: item.promotionId
      ? demo.nameOf('promotion', item.promotionId)
      : undefined,
  });
  const table = demo.table<Campaign>(
    'campaign',
    campaignTitle,
    (start, chance) => makeCampaigns(start, chance).map(settle),
  );

  return demoSource<Campaign, CampaignDraft, CampaignRecord>({
    label: 'campaign',
    table,
    select: selectCampaigns,
    begin: (draft, id) => ({
      status: 'draft',
      spent: demo.money(0),
      impressions: 0,
      clicks: 0,
      sales: 0,
      ...draft,
      id,
    }),
    settle,

    canBecome: canCampaignBecome,
  });
}
