import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import {
  ActionsFake,
  provideActionsFake,
} from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { OrderStatus, orderTitle } from '@marketplace/entities/order/model';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import { provideCheckoutFakes } from '@marketplace/purchase/checkout/testing';
import { ConfirmationPage } from '../confirmation-page/confirmation-page';

describe(ConfirmationPage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(orderTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(orderTitle(ONE));
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(orderTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'placed' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Mark as paid' }),
    );

    await expect
      .poll(() => fake.getOrders())
      .toMatchObject([{ status: 'paid' }]);
  });

  it('offers only what this market can do', async () => {
    openPage({ unavailable: [] });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Have it delivered' }),
    );
    await userEvent.click(screen.getByRole('button', { name: 'More' }));

    expect(TestBed.inject(ActionsFake).ran()).toEqual([
      { name: 'transport.quote', params: { orderId: ONE.id } },
    ]);
  });

  const ONE = orderMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
    unavailable = [],
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: OrderStatus;
    readonly unavailable?: readonly string[];
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideCheckoutFakes({ orders: [{ ...ONE, status }] }),
        provideApiClientFake(),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    TestBed.inject(ActionsFake).setUnavailable(...unavailable);
    const fake = TestBed.inject(OrderRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ConfirmationPage);
    return fake;
  }
});
