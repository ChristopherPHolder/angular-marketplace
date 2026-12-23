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
  ChallengesSeed,
  provideChallengesFakes,
} from '@marketplace/rewards/challenges/testing';
import { JoinedTodayWidget } from '../joined-today-widget/joined-today-widget';

const rewardsInTest = [
  rewardMother.build({ id: 'demo:1', title: 'Spring badge', redeemed: 260 }),
  rewardMother.build({ id: 'demo:2', title: 'Review voucher', redeemed: 190 }),
  rewardMother.build({ id: 'demo:3', title: 'Repair kit', redeemed: 85 }),
];

describe(JoinedTodayWidget, () => {
  it('starts with the largest', async () => {
    mountJoinedToday();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Spring badge');
  });

  it('disappears when there is nothing to show', async () => {
    mountJoinedToday({ seed: { rewards: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No challenge runs');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountJoinedToday({ seed: { rewards: [] } });

    const words = await screen.findByText('No challenge runs');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountJoinedToday({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountJoinedToday({
    seed = { rewards: rewardsInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ChallengesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideChallengesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(RewardRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(JoinedTodayWidget);
    return repository;
  }
});
