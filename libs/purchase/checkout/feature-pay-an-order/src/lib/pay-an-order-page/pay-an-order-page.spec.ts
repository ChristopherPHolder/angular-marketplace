import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { useMarket } from '@marketplace/core/configuration/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { Order } from '@marketplace/entities/order/model';
import { orderMother } from '@marketplace/entities/order/testing';
import { provideCheckoutFakes } from '@marketplace/purchase/checkout/testing';
import { PayAnOrderPage } from './pay-an-order-page';

const PAY = 'markets/wheels/areas/purchase/order-payments';

describe(PayAnOrderPage, () => {
  it('pays an order that waits, and goes back to it', async () => {
    const api = await openPage({ status: 'placed' });
    api.onPost(PAY, orderMother.build({ id: 'demo:8', status: 'paid' }));
    expect(screen.queryByLabelText('Bank transfer')).toBeNull();

    await payBy('Wallet');

    await vi.waitFor(() =>
      expect(TestBed.inject(Router).url).toBe(
        '/wheels/orders/history/order/demo:8',
      ),
    );
    expect(api.writes).toMatchObject([
      { path: PAY, body: { orderId: 'demo:8', method: 'wallet' } },
    ]);
  });

  it('says why it can’t be paid', async () => {
    const api = await openPage({ status: 'placed' });
    const reason = 'This order can’t be paid any more';
    api.fail('POST', PAY, 409, reason);

    await payBy('Card');

    expect(await screen.findByText(reason)).toBeInstanceOf(HTMLElement);
  });

  it('asks nobody to pay twice', async () => {
    await openPage({ status: 'shipped' });

    expect(
      await screen.findByRole('heading', { name: 'This is paid already' }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('button', { name: 'Pay now' })).toBeNull();
  });

  it('has nothing to choose where only a bank will do', async () => {
    await openPage({ status: 'placed' }, ['Bank transfer']);

    expect(
      await screen.findByText(/This market takes bank transfers only/),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('button', { name: 'Pay now' })).toBeNull();
  });

  async function payBy(way: string) {
    await screen.findByRole('button', { name: 'Pay now' });
    await fillInForm({ 'How do you want to pay?': way });
    await userEvent.click(screen.getByRole('button', { name: 'Pay now' }));
  }

  async function openPage(
    order: Partial<Order>,
    payments?: readonly string[],
  ): Promise<ApiClientFake> {
    TestBed.configureTestingModule({
      providers: [
        provideCheckoutFakes({
          orders: [orderMother.build({ id: 'demo:8', ...order })],
        }),
        provideApiClientFake(),
        provideSignedInUser(),
        provideRouter([
          { path: 'pay/:id', component: PayAnOrderPage },
          { path: '**', children: [] },
        ]),
      ],
    });
    if (payments) useMarket({ selling: { checkout: { payments } } });
    await RouterTestingHarness.create('/pay/demo:8');
    return TestBed.inject(ApiClientFake);
  }
});
