import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Order } from '@marketplace/entities/order/model';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import { provideCancellationsFakes } from '@marketplace/orders/cancellations/testing';
import { CancelAnOrderPage } from './cancel-an-order-page';

describe(CancelAnOrderPage, () => {
  it('stops the order, tells why, and says where the money is', async () => {
    const fake = openPage({ status: 'paid' });

    await userEvent.click(
      await screen.findByRole('radio', { name: 'It takes too long' }),
    );
    expect(await screen.findByText(/It should be with you on/)).toBeInstanceOf(
      HTMLElement,
    );
    await stop();

    await expect
      .poll(() => fake.getOrders())
      .toMatchObject([{ status: 'cancelled', note: 'It takes too long' }]);
    expect(
      await screen.findByText(
        'We told the seller. Your €90 is on its way back.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  it('promises no money when nothing was paid', async () => {
    openPage({ status: 'placed' });

    await screen.findByText(
      'You haven’t paid yet, so there is nothing to give back.',
    );
    await stop();

    expect(
      await screen.findByText('We told the seller. You have nothing to pay.'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('is too late once it left', async () => {
    openPage({ status: 'shipped' });

    expect(
      await screen.findByText('It is too late to cancel this one'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.queryByRole('button', { name: 'Cancel the order' }),
    ).toBeNull();
  });

  it('keeps the order when the server says no', async () => {
    const fake = openPage({ status: 'paid' });
    await screen.findByRole('button', { name: 'Cancel the order' });

    fake.refuse(503);
    await stop();

    expect((await screen.findByRole('alert')).textContent).toMatch(
      /That didn’t work/,
    );
    expect(fake.getOrders()).toMatchObject([{ status: 'paid' }]);
  });

  it('asks which order when it comes without one', async () => {
    openPage({ status: 'paid' }, '');

    const link = await screen.findByRole('link', { name: 'Chair' });

    expect(link.getAttribute('href')).toBe(
      '/wheels/orders/cancellations?orderId=demo:4',
    );
  });

  const stop = async () =>
    userEvent.click(
      await screen.findByRole('button', { name: 'Cancel the order' }),
    );

  function openPage(changes: Partial<Order>, orderId = 'demo:4') {
    const [line] = orderMother.build().lines;
    TestBed.configureTestingModule({
      providers: [
        provideCancellationsFakes({
          orders: [
            orderMother.build({
              id: 'demo:4',
              lines: [{ ...line, listingName: 'Chair', quantity: 1 }],
              total: { amount: 90, currency: 'EUR' },
              expectedAt: '2026-03-20T12:00:00Z',
              note: undefined,
              ...changes,
            }),
          ],
        }),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(CancelAnOrderPage, {
      bindings: [inputBinding('orderId', () => orderId)],
    });
    return TestBed.inject(OrderRepositoryFake);
  }
});
