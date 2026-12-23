import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { rewardTitle } from '@marketplace/entities/reward/model';
import {
  rewardMother,
  provideRewardRepositoryFake,
  RewardRepositoryFake,
} from '@marketplace/entities/reward/testing';
import { RewardsPage } from './rewards-page';

describe(RewardsPage, () => {
  it('shows what there is', async () => {
    const one = rewardMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideRewardRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(RewardRepositoryFake).setRewards([one]);
    TestBed.createComponent(RewardsPage);

    expect(
      (await screen.findAllByText(rewardTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
