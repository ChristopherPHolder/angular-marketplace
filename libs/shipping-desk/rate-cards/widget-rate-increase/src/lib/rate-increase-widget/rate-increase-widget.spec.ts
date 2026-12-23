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
  RateCardsSeed,
  provideRateCardsFakes,
} from '@marketplace/shipping-desk/rate-cards/testing';
import { RateIncreaseWidget } from '../rate-increase-widget/rate-increase-widget';

describe(RateIncreaseWidget, () => {
  it('counts down to the next one', async () => {
    mountRateIncrease();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountRateIncrease({
      seed: { rateCards: [] },
      options: { whenEmpty: 'say' },
    });

    expect(await screen.findByText('No change is coming')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountRateIncrease({
      seed: { rateCards: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No change is coming');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRateIncrease({ seed: { rateCards: [] } });

    const words = await screen.findByText('No change is coming');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRateIncrease({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountRateIncrease({
    seed = {
      rateCards: [
        rateCardMother.build({
          id: 'demo:1',
          validFrom: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: RateCardsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRateCardsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(RateCardRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RateIncreaseWidget);
    return repository;
  }
});
