import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { orderTitle } from '@marketplace/entities/order/model';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import {
  StoreFulfilmentSeed,
  provideStoreFulfilmentFakes,
} from '@marketplace/fulfilment/store-fulfilment/testing';
import { StoreOrdersPage } from '../store-orders-page/store-orders-page';

describe(StoreOrdersPage, () => {
  it('shows what there is', async () => {
    const orders = orderMother.list(3, { deliveryMode: 'pickup' });
    await openPage({ orders });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Store orders' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(orderTitle(orders[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { orders: orderMother.list(2, { deliveryMode: 'pickup' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const orders = orderMother.list(1, { deliveryMode: 'pickup' });
    await openPage({ orders }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(OrderRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(orderTitle(orders[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      orders: orderMother.list(2, { deliveryMode: 'pickup', status: 'placed' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Cancel (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(OrderRepositoryFake)
          .getOrders()
          .map(({ status }) => status),
      )
      .toEqual(['cancelled', 'cancelled']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = orderMother.list(2, { deliveryMode: 'pickup' });
    await openPage(
      {
        orders: [
          { ...first, status: 'placed' },
          { ...second, status: 'paid' },
        ],
      },
      '?status=paid',
    );

    expect(
      (await screen.findAllByText(orderTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(orderTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: StoreFulfilmentSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideStoreFulfilmentFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: StoreOrdersPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(OrderRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
