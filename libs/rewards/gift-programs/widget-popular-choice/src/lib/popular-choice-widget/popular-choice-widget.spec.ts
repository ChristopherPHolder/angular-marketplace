import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { rewardTitle } from '@marketplace/entities/reward/model';
import {
  RewardRepositoryFake,
  rewardMother,
} from '@marketplace/entities/reward/testing';
import {
  GiftProgramsSeed,
  provideGiftProgramsFakes,
} from '@marketplace/rewards/gift-programs/testing';
import { PopularChoiceWidget } from '../popular-choice-widget/popular-choice-widget';

const reward = rewardMother.build({ id: 'demo:1', status: 'offered' });

describe(PopularChoiceWidget, () => {
  it('leads to all about it', async () => {
    mountPopularChoice();

    const link = await screen.findByRole('link', { name: 'Open the gift' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/rewards/gift-programs/gift-program/demo:1');
  });

  it('disappears when there is nothing to show', async () => {
    mountPopularChoice({
      seed: { rewards: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No gift was chosen');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPopularChoice({ seed: { rewards: [] } });

    const words = await screen.findByText('No gift was chosen');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPopularChoice({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountPopularChoice();

    expect(
      (await screen.findAllByText(rewardTitle(reward))).length,
    ).toBeGreaterThan(0);
  });

  function mountPopularChoice({
    seed = { rewards: [reward] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: GiftProgramsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideGiftProgramsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(RewardRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PopularChoiceWidget);
    return repository;
  }
});
