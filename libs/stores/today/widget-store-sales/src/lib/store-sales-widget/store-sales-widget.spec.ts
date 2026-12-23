import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import {
  TodaySeed,
  provideTodayFakes,
} from '@marketplace/stores/today/testing';
import { StoreSalesWidget } from '../store-sales-widget/store-sales-widget';

const ordersInTest = (
  ['pickup', 'pickup', 'pickup', 'parcel', 'parcel', 'freight'] as const
).map((deliveryMode, index) =>
  orderMother.build({
    id: `demo:${index + 1}`,
    deliveryMode,
    total: { amount: 100, currency: 'EUR' },
  }),
);

describe(StoreSalesWidget, () => {
  it('starts with the largest', async () => {
    mountStoreSales();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Picked up');
  });

  it('disappears when there is nothing to show', async () => {
    mountStoreSales({ seed: { orders: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nothing was sold yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountStoreSales({ seed: { orders: [] } });

    const words = await screen.findByText('Nothing was sold yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountStoreSales({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountStoreSales({
    seed = { orders: ordersInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: TodaySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTodayFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(OrderRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(StoreSalesWidget);
    return repository;
  }
});
