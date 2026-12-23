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
import { HomeSeed, provideHomeFakes } from '@marketplace/rewards/home/testing';
import { RedemptionsTodayWidget } from '../redemptions-today-widget/redemptions-today-widget';

const rewardsInTest = [
  rewardMother.build({ id: 'demo:1', title: 'Coffee voucher', redeemed: 180 }),
  rewardMother.build({ id: 'demo:2', title: 'Free delivery', redeemed: 124 }),
  rewardMother.build({ id: 'demo:3', title: 'Tote bag', redeemed: 47 }),
];

describe(RedemptionsTodayWidget, () => {
  it('starts with the largest', async () => {
    mountRedemptionsToday();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Coffee voucher');
  });

  it('disappears when there is nothing to show', async () => {
    mountRedemptionsToday({
      seed: { rewards: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing was redeemed');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRedemptionsToday({ seed: { rewards: [] } });

    const words = await screen.findByText('Nothing was redeemed');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRedemptionsToday({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountRedemptionsToday({
    seed = { rewards: rewardsInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HomeSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHomeFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(RewardRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RedemptionsTodayWidget);
    return repository;
  }
});
