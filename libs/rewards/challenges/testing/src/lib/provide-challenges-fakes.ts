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
import { Reward } from '@marketplace/entities/reward/model';
import {
  RewardRepositoryFake,
  provideRewardRepositoryFake,
  rewardMother,
} from '@marketplace/entities/reward/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ChallengesSeed {
  readonly campaigns?: readonly Campaign[];
  readonly rewards?: readonly Reward[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideChallengesFakes({ campaigns: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(CampaignRepositoryFake).refuse(500)`.
 */
export function provideChallengesFakes(
  seed: ChallengesSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['rewards.challenges.view', 'rewards.challenges.manage'],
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
    provideRewardRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(CampaignRepositoryFake).setCampaigns(
        seed.campaigns ?? campaignMother.list(5),
      );
      inject(RewardRepositoryFake).setRewards(
        seed.rewards ?? rewardMother.list(5),
      );
    }),
  ]);
}
