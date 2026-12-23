import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { rewardTitle } from '@marketplace/entities/reward/model';
import {
  RewardRepositoryFake,
  rewardMother,
} from '@marketplace/entities/reward/testing';
import {
  CatalogOfRewardsSeed,
  provideCatalogOfRewardsFakes,
} from '@marketplace/rewards/catalog-of-rewards/testing';
import { RewardsPage } from '../rewards-page/rewards-page';

describe(RewardsPage, () => {
  it('shows what there is', async () => {
    const rewards = rewardMother.list(3, {});
    await openPage({ rewards });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Rewards' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(rewardTitle(rewards[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      rewards: [
        rewardMother.build({ id: 'demo:1', title: 'Lantern' }),
        rewardMother.build({ id: 'demo:2', title: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ rewards: rewardMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const rewards = rewardMother.list(1, {});
    await openPage({ rewards }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(RewardRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(rewardTitle(rewards[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ rewards: rewardMother.list(2, { status: 'offered' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Pause (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(RewardRepositoryFake)
          .getRewards()
          .map(({ status }) => status),
      )
      .toEqual(['paused', 'paused']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = rewardMother.list(2);
    await openPage(
      {
        rewards: [
          { ...first, status: 'draft' },
          { ...second, status: 'offered' },
        ],
      },
      '?status=offered',
    );

    expect(
      (await screen.findAllByText(rewardTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(rewardTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: CatalogOfRewardsSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideCatalogOfRewardsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: RewardsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(RewardRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
