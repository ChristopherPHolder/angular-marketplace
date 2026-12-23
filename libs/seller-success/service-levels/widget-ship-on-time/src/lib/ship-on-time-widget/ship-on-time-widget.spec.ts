import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import {
  ServiceLevelsSeed,
  provideServiceLevelsFakes,
} from '@marketplace/seller-success/service-levels/testing';
import { ShipOnTimeWidget } from '../ship-on-time-widget/ship-on-time-widget';

describe(ShipOnTimeWidget, () => {
  it('adds up what counts', async () => {
    mountShipOnTime();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountShipOnTime({ seed: { orders: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No order yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountShipOnTime({ seed: { orders: [] } });

    const words = await screen.findByText('No order yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountShipOnTime({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountShipOnTime({
    seed = { orders: orderMother.list(4, { status: 'shipped' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ServiceLevelsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideServiceLevelsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(OrderRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ShipOnTimeWidget);
    return repository;
  }
});
