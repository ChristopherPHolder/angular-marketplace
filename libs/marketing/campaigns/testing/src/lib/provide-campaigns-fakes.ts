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
import { Segment } from '@marketplace/entities/segment/model';
import {
  SegmentRepositoryFake,
  provideSegmentRepositoryFake,
  segmentMother,
} from '@marketplace/entities/segment/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface CampaignsSeed {
  readonly marketingCampaigns?: readonly MarketingCampaign[];
  readonly segments?: readonly Segment[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideCampaignsFakes({ marketingCampaigns: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(MarketingCampaignRepositoryFake).refuse(500)`.
 */
export function provideCampaignsFakes(
  seed: CampaignsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['marketing.campaigns.view', 'marketing.campaigns.manage'],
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
    provideSegmentRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(MarketingCampaignRepositoryFake).setMarketingCampaigns(
        seed.marketingCampaigns ?? marketingCampaignMother.list(5),
      );
      inject(SegmentRepositoryFake).setSegments(
        seed.segments ?? segmentMother.list(5),
      );
    }),
  ]);
}
