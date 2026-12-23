import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  RentalRepositoryFake,
  rentalMother,
} from '@marketplace/entities/rental/testing';
import {
  HandoversSeed,
  provideHandoversFakes,
} from '@marketplace/rentals/handovers/testing';
import { NextPickupWidget } from '../next-pickup-widget/next-pickup-widget';

describe(NextPickupWidget, () => {
  it('counts down to the next one', async () => {
    mountNextPickup();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountNextPickup({ seed: { rentals: [] }, options: { whenEmpty: 'say' } });

    expect(
      await screen.findByText('Nobody is coming to pick up'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('disappears when there is nothing to show', async () => {
    mountNextPickup({ seed: { rentals: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nobody is coming to pick up');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNextPickup({ seed: { rentals: [] } });

    const words = await screen.findByText('Nobody is coming to pick up');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNextPickup({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountNextPickup({
    seed = {
      rentals: [
        rentalMother.build({
          id: 'demo:1',
          status: 'reserved',
          from: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HandoversSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHandoversFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(RentalRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(NextPickupWidget);
    return repository;
  }
});
