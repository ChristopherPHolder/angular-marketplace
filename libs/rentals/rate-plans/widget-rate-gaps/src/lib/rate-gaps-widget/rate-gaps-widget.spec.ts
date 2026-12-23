import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  RateCardRepositoryFake,
  rateCardMother,
} from '@marketplace/entities/rate-card/testing';
import {
  RatePlansSeed,
  provideRatePlansFakes,
} from '@marketplace/rentals/rate-plans/testing';
import { RateGapsWidget } from '../rate-gaps-widget/rate-gaps-widget';

describe(RateGapsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountRateGaps({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(rateCardMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountRateGaps({ label: 'In a tab' });

    await screen.findAllByText(rateCardMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Rates not yet in force' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountRateGaps({ seed: { rateCards: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Every rate is active');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRateGaps({ seed: { rateCards: [] } });

    const words = await screen.findByText('Every rate is active');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRateGaps({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountRateGaps();

    expect(
      (await screen.findAllByText(rateCardMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountRateGaps({
    seed = {
      rateCards: rateCardMother.list(4, {
        status: 'draft',
        validFrom: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: RatePlansSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRatePlansFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(RateCardRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RateGapsWidget);
    return repository;
  }
});
