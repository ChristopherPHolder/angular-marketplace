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
import { Item } from '@marketplace/entities/item/model';
import {
  ItemRepositoryFake,
  itemMother,
  provideItemRepositoryFake,
} from '@marketplace/entities/item/testing';
import { MarketingCampaign } from '@marketplace/entities/marketing-campaign/model';
import {
  MarketingCampaignRepositoryFake,
  marketingCampaignMother,
  provideMarketingCampaignRepositoryFake,
} from '@marketplace/entities/marketing-campaign/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface LaunchesSeed {
  readonly marketingCampaigns?: readonly MarketingCampaign[];
  readonly items?: readonly Item[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideLaunchesFakes({ marketingCampaigns: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(MarketingCampaignRepositoryFake).refuse(500)`.
 */
export function provideLaunchesFakes(
  seed: LaunchesSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['marketing.launches.view', 'marketing.launches.manage'],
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
    provideItemRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(MarketingCampaignRepositoryFake).setMarketingCampaigns(
        seed.marketingCampaigns ?? marketingCampaignMother.list(5),
      );
      inject(ItemRepositoryFake).setItems(seed.items ?? itemMother.list(5));
    }),
  ]);
}
