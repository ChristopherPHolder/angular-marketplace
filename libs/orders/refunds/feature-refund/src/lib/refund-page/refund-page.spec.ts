import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { OrderStatus } from '@marketplace/entities/order/model';
import { orderMother } from '@marketplace/entities/order/testing';
import { Payment } from '@marketplace/entities/payment/model';
import {
  PaymentRepositoryFake,
  paymentMother,
} from '@marketplace/entities/payment/testing';
import { provideRefundsFakes } from '@marketplace/orders/refunds/testing';
import { RefundPage } from './refund-page';

const euros = (amount: number) => ({ amount, currency: 'EUR' });

describe(RefundPage, () => {
  it('says how much came back, why, and how long it takes', async () => {
    openPage(
      {
        status: 'partly-refunded',
        amount: euros(90),
        refunded: euros(20),
        method: 'card',
      },
      'returned',
    );

    expect(await screen.findByText('3 to 5 working days')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.getByText('€70')).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByText('You sent it back, and the seller has it.'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('doesn’t promise anything for a payment that stayed', async () => {
    openPage({ status: 'paid', refunded: undefined }, 'delivered');

    expect(
      await screen.findByText('Nothing came back of this payment'),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('The seller keeps')).toBeNull();
  });

  it('can be tried again', async () => {
    const fake = openPage({ status: 'refunded' }, 'cancelled', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      await screen.findByText('The order was cancelled before it left.'),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage(
    changes: Partial<Payment>,
    status: OrderStatus,
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideRefundsFakes({
          payments: [
            paymentMother.build({
              id: 'demo:4',
              orderId: 'demo:7',
              ...changes,
            }),
          ],
          orders: [orderMother.build({ id: 'demo:7', status })],
        }),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: 'demo:4' })) },
        },
      ],
    });
    const fake = TestBed.inject(PaymentRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(RefundPage);
    return fake;
  }
});
