import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { rewardTitle } from '@marketplace/entities/reward/model';
import {
  rewardMother,
  provideRewardRepositoryFake,
  RewardRepositoryFake,
} from '@marketplace/entities/reward/testing';
import { RewardRecordPage } from './reward-record-page';

describe(RewardRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = rewardMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideRewardRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(RewardRepositoryFake).setRewards([one]);
    TestBed.createComponent(RewardRecordPage);

    expect(
      (await screen.findAllByText(rewardTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
