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
  HomeSeed,
  provideHomeFakes,
} from '@marketplace/fulfilment/home/testing';
import { OrdersToFulfilPage } from '../orders-to-fulfil-page/orders-to-fulfil-page';

describe(OrdersToFulfilPage, () => {
  it('shows what there is', async () => {
    const orders = orderMother.list(3, { status: 'paid' });
    await openPage({ orders });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Orders to fulfil',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(orderTitle(orders[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { orders: orderMother.list(2, { status: 'paid' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const orders = orderMother.list(1, { status: 'paid' });
    await openPage({ orders }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(OrderRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(orderTitle(orders[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ orders: orderMother.list(2, { status: 'paid' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Start preparing (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(OrderRepositoryFake)
          .getOrders()
          .map(({ status }) => status),
      )
      .toEqual(['preparing', 'preparing']);
  });

  async function openPage(seed: HomeSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideHomeFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: OrdersToFulfilPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(OrderRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
