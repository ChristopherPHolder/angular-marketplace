import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { rewardTitle } from '@marketplace/entities/reward/model';
import {
  RewardRepositoryFake,
  rewardMother,
} from '@marketplace/entities/reward/testing';
import { providePartnerRewardsFakes } from '@marketplace/rewards/partner-rewards/testing';
import { RewardPartnerPage } from '../reward-partner-page/reward-partner-page';

describe(RewardPartnerPage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(rewardTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(rewardTitle(ONE));
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(rewardTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  const ONE = rewardMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
  }: {
    readonly id?: string;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        providePartnerRewardsFakes({ rewards: [ONE] }),
        provideApiClientFake(),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(RewardRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(RewardPartnerPage);
    return fake;
  }
});
