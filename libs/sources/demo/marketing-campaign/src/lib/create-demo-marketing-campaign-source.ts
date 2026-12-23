import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { MarketingCampaignSource } from '@marketplace/entities/marketing-campaign/contract';
import {
  MarketingCampaign,
  MarketingCampaignDraft,
  canMarketingCampaignBecome,
  marketingCampaignTitle,
  selectMarketingCampaigns,
  marketingCampaignProblem,
} from '@marketplace/entities/marketing-campaign/model';

import { makeMarketingCampaigns } from './make-marketing-campaigns';

/** Marketing campaigns that live in memory. What people change stays until the server stops. */
export function createDemoMarketingCampaignSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): MarketingCampaignSource {
  const demo = connection.market(market);

  const settle = (item: MarketingCampaign): MarketingCampaign => item;
  const table = demo.table<MarketingCampaign>(
    'marketing-campaign',
    marketingCampaignTitle,
    (start, chance) => makeMarketingCampaigns(start, chance).map(settle),
  );

  return demoSource<
    MarketingCampaign,
    MarketingCampaignDraft,
    MarketingCampaign
  >({
    label: 'marketing campaign',
    table,
    select: selectMarketingCampaigns,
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

    canBecome: canMarketingCampaignBecome,
    problem: (after) => marketingCampaignProblem(after),
  });
}
