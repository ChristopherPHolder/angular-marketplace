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
  PreordersSeed,
  providePreordersFakes,
} from '@marketplace/fulfilment/preorders/testing';
import { UnitsReservedWidget } from '../units-reserved-widget/units-reserved-widget';

describe(UnitsReservedWidget, () => {
  it('adds up what counts', async () => {
    mountUnitsReserved();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountUnitsReserved({
      seed: { orders: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No preorders yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountUnitsReserved({ seed: { orders: [] } });

    const words = await screen.findByText('No preorders yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountUnitsReserved({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountUnitsReserved({
    seed = { orders: orderMother.list(4, { status: 'paid' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PreordersSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePreordersFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(OrderRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(UnitsReservedWidget);
    return repository;
  }
});
