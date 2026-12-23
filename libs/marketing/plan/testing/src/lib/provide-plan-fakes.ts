import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { MarketingCampaign } from '@marketplace/entities/marketing-campaign/model';
import {
  MarketingCampaignRepositoryFake,
  marketingCampaignMother,
  provideMarketingCampaignRepositoryFake,
} from '@marketplace/entities/marketing-campaign/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface PlanSeed {
  readonly marketingCampaigns?: readonly MarketingCampaign[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [providePlanFakes({ marketingCampaigns: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(MarketingCampaignRepositoryFake).refuse(500)`.
 */
export function providePlanFakes(seed: PlanSeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['marketing.plan.view', 'marketing.plan.manage'],
    }),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    {
      // Nobody arranged these pages, so they show only their own content.
      provide: LayoutRegistry,
      useValue: {
        find: () => undefined,
        load: () => Promise.reject(new Error('No layouts here')),
      } satisfies LayoutRegistry,
    },
    provideMarketingCampaignRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(MarketingCampaignRepositoryFake).setMarketingCampaigns(
        seed.marketingCampaigns ?? marketingCampaignMother.list(5),
      );
    }),
  ]);
}
