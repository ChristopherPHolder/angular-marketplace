import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  RewardRepositoryFake,
  rewardMother,
} from '@marketplace/entities/reward/testing';
import {
  EarningRulesSeed,
  provideEarningRulesFakes,
} from '@marketplace/rewards/earning-rules/testing';
import { CostOfPointsWidget } from '../cost-of-points-widget/cost-of-points-widget';

const rewardsInTest = [
  rewardMother.build({ id: 'demo:1', title: 'Workshop day', points: 4000 }),
  rewardMother.build({ id: 'demo:2', title: 'Gift box', points: 1500 }),
  rewardMother.build({ id: 'demo:3', title: 'Sticker set', points: 200 }),
];

describe(CostOfPointsWidget, () => {
  it('says which was the highest', async () => {
    mountCostOfPoints();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('Workshop day');
  });

  it('has every number in its table', async () => {
    mountCostOfPoints();
    const table = within(await screen.findByRole('table', { name: 'Points' }));

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(4);
  });

  it('disappears when there is nothing to show', async () => {
    mountCostOfPoints({
      seed: { rewards: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No rewards yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCostOfPoints({ seed: { rewards: [] } });

    const words = await screen.findByText('No rewards yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCostOfPoints({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountCostOfPoints({
    seed = { rewards: rewardsInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: EarningRulesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideEarningRulesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(RewardRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CostOfPointsWidget);
    return repository;
  }
});
