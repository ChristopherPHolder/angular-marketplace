import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  AddressRepositoryFake,
  addressMother,
} from '@marketplace/entities/address/testing';
import {
  DeliveryPointsSeed,
  provideDeliveryPointsFakes,
} from '@marketplace/procurement/delivery-points/testing';
import { NextArrivalsWidget } from '../next-arrivals-widget/next-arrivals-widget';

describe(NextArrivalsWidget, () => {
  it('names the groups and what they come to', async () => {
    mountNextArrivals();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountNextArrivals({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountNextArrivals({
      seed: { addresses: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No delivery point is set up');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNextArrivals({ seed: { addresses: [] } });

    const words = await screen.findByText('No delivery point is set up');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNextArrivals({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountNextArrivals({
    seed = { addresses: addressMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DeliveryPointsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideDeliveryPointsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(AddressRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(NextArrivalsWidget);
    return repository;
  }
});
