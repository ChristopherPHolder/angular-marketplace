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
  PickupDeskSeed,
  providePickupDeskFakes,
} from '@marketplace/stores/pickup-desk/testing';
import { OrdersToPickUpPage } from '../orders-to-pick-up-page/orders-to-pick-up-page';

describe(OrdersToPickUpPage, () => {
  it('shows what there is', async () => {
    const orders = orderMother.list(3, { status: 'ready' });
    await openPage({ orders });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Orders to pick up',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(orderTitle(orders[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { orders: orderMother.list(2, { status: 'ready' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const orders = orderMother.list(1, { status: 'ready' });
    await openPage({ orders }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(OrderRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(orderTitle(orders[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ orders: orderMother.list(2, { status: 'ready' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Mark as delivered (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(OrderRepositoryFake)
          .getOrders()
          .map(({ status }) => status),
      )
      .toEqual(['delivered', 'delivered']);
  });

  async function openPage(seed: PickupDeskSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        providePickupDeskFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: OrdersToPickUpPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(OrderRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
