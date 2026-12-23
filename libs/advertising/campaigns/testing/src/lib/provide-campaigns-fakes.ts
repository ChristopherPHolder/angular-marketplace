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
import { Campaign } from '@marketplace/entities/campaign/model';
import {
  CampaignRepositoryFake,
  campaignMother,
  provideCampaignRepositoryFake,
} from '@marketplace/entities/campaign/testing';
import { provideMediaAssetRepositoryFake } from '@marketplace/entities/media-asset/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface CampaignsSeed {
  readonly campaigns?: readonly Campaign[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideCampaignsFakes({ campaigns: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(CampaignRepositoryFake).refuse(500)`.
 */
export function provideCampaignsFakes(
  seed: CampaignsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'advertising.campaigns.view',
        'advertising.campaigns.manage',
      ],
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
    provideCampaignRepositoryFake(),
    provideMediaAssetRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(CampaignRepositoryFake).setCampaigns(
        seed.campaigns ?? campaignMother.list(5),
      );
    }),
  ]);
}
