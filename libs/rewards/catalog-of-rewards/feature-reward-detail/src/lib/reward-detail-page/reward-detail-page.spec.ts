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
import { RewardStatus, rewardTitle } from '@marketplace/entities/reward/model';
import {
  RewardRepositoryFake,
  rewardMother,
} from '@marketplace/entities/reward/testing';
import { provideCatalogOfRewardsFakes } from '@marketplace/rewards/catalog-of-rewards/testing';
import { RewardDetailPage } from '../reward-detail-page/reward-detail-page';

describe(RewardDetailPage, () => {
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

  it('takes the next step', async () => {
    const fake = openPage({ status: 'offered' });

    await userEvent.click(await screen.findByRole('button', { name: 'Pause' }));

    await expect
      .poll(() => fake.getRewards())
      .toMatchObject([{ status: 'paused' }]);
  });

  const ONE = rewardMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: RewardStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideCatalogOfRewardsFakes({ rewards: [{ ...ONE, status }] }),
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
    TestBed.createComponent(RewardDetailPage);
    return fake;
  }
});
