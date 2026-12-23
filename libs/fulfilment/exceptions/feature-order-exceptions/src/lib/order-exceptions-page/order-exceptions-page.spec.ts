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
  ExceptionsSeed,
  provideExceptionsFakes,
} from '@marketplace/fulfilment/exceptions/testing';
import { OrderExceptionsPage } from '../order-exceptions-page/order-exceptions-page';

describe(OrderExceptionsPage, () => {
  it('shows what there is', async () => {
    const orders = orderMother.list(3, {});
    await openPage({ orders });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Order exceptions',
      }),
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

  async function openPage(seed: ExceptionsSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideExceptionsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: OrderExceptionsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(OrderRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
