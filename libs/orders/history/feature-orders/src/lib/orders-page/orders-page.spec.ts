import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Order } from '@marketplace/entities/order/model';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import {
  HistorySeed,
  provideHistoryFakes,
} from '@marketplace/orders/history/testing';
import { OrdersPage } from './orders-page';

describe(OrdersPage, () => {
  it('has the orders of a month together, with what they cost', async () => {
    await openPage({
      orders: [
        order('A-3', '2026-03-05', 20),
        order('A-2', '2026-03-01', 30),
        order('A-1', '2026-02-01', 5),
      ],
    });

    expect(
      await screen.findByRole('heading', { level: 2, name: 'March 2026' }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('€50 spent')).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('heading', { level: 2, name: 'February 2026' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('narrows down to what is on the way', async () => {
    await openPage({
      orders: [
        { ...order('A-3', '2026-03-05', 20), status: 'shipped' },
        { ...order('A-2', '2026-03-01', 30), status: 'delivered' },
      ],
    });
    const tabs = within(await screen.findByRole('radiogroup'));

    await userEvent.click(tabs.getByRole('radio', { name: /On the way/ }));

    await expect.poll(() => screen.queryByText('A-2')).toBeNull();
    expect(await screen.findByText('A-3')).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(Router).url).toContain('status=');
  });

  it('takes note when somebody has what they picked up', async () => {
    await openPage({
      orders: [{ ...order('A-3', '2026-03-05', 20), status: 'ready' }],
    });

    await userEvent.click(
      await screen.findByRole('button', { name: 'I have it' }),
    );

    await expect
      .poll(() => TestBed.inject(OrderRepositoryFake).getOrders())
      .toMatchObject([{ status: 'delivered' }]);
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ orders: orderMother.list(2) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    await openPage({ orders: [order('A-1', '2026-02-01', 5)] }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(OrderRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(await screen.findByText('A-1')).toBeInstanceOf(HTMLElement);
  });

  function order(number: string, day: string, amount: number): Order {
    return orderMother.build({
      id: `demo:${number}`,
      number,
      status: 'delivered',
      placedAt: `${day}T09:00:00Z`,
      total: { amount, currency: 'EUR' },
    });
  }

  async function openPage(seed: HistorySeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideHistoryFakes(seed),
        provideRouter(
          [{ path: 'page', component: OrdersPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(OrderRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
