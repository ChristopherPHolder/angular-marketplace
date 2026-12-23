import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  RewardRepositoryFake,
  rewardMother,
} from '@marketplace/entities/reward/testing';
import {
  CatalogOfRewardsSeed,
  provideCatalogOfRewardsFakes,
} from '@marketplace/rewards/catalog-of-rewards/testing';
import { MostWantedWidget } from '../most-wanted-widget/most-wanted-widget';

describe(MostWantedWidget, () => {
  it('shows no more than the market wants', async () => {
    mountMostWanted({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(rewardMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountMostWanted({ label: 'In a tab' });

    await screen.findAllByText(rewardMother.list(1)[0].title);
    expect(screen.queryByRole('heading', { name: 'Most wanted' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountMostWanted({ seed: { rewards: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No rewards yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountMostWanted({ seed: { rewards: [] } });

    const words = await screen.findByText('No rewards yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountMostWanted({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountMostWanted();

    expect(
      (await screen.findAllByText(rewardMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountMostWanted({
    seed = {
      rewards: rewardMother.list(4, { status: 'offered', redeemed: 7 }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CatalogOfRewardsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCatalogOfRewardsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(RewardRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(MostWantedWidget);
    return repository;
  }
});
