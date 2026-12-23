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
  BlanketOrdersSeed,
  provideBlanketOrdersFakes,
} from '@marketplace/procurement/blanket-orders/testing';
import { BlanketOrdersPage } from '../blanket-orders-page/blanket-orders-page';

describe(BlanketOrdersPage, () => {
  it('shows what there is', async () => {
    const orders = orderMother.list(3, {});
    await openPage({ orders });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Blanket orders' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(orderTitle(orders[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ orders: orderMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const orders = orderMother.list(1, {});
    await openPage({ orders }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(OrderRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(orderTitle(orders[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ orders: orderMother.list(2, { status: 'placed' }) });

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
    const [first, second] = orderMother.list(2);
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
    seed: BlanketOrdersSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideBlanketOrdersFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: BlanketOrdersPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(OrderRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
