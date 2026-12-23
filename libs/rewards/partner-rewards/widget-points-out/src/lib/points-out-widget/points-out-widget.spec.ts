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
  PartnerRewardsSeed,
  providePartnerRewardsFakes,
} from '@marketplace/rewards/partner-rewards/testing';
import { PointsOutWidget } from '../points-out-widget/points-out-widget';

describe(PointsOutWidget, () => {
  it('shows no more than the market wants', async () => {
    mountPointsOut({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(rewardMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountPointsOut({ label: 'In a tab' });

    await screen.findAllByText(rewardMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Rewards of partners' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountPointsOut({ seed: { rewards: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No partner rewards');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPointsOut({ seed: { rewards: [] } });

    const words = await screen.findByText('No partner rewards');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPointsOut({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountPointsOut();

    expect(
      (await screen.findAllByText(rewardMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountPointsOut({
    seed = { rewards: rewardMother.list(4, { status: 'offered', points: 7 }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PartnerRewardsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePartnerRewardsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(RewardRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PointsOutWidget);
    return repository;
  }
});
