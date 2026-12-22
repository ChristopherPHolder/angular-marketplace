import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Payment } from '@marketplace/entities/payment/model';
import {
  PaymentRepositoryFake,
  paymentMother,
} from '@marketplace/entities/payment/testing';
import { provideRefundsFakes } from '@marketplace/orders/refunds/testing';
import { RefundsPage } from './refunds-page';

const euros = (amount: number) => ({ amount, currency: 'EUR' });

describe(RefundsPage, () => {
  it('shows how much came back, and what of', async () => {
    openPage([
      paymentMother.build({
        id: 'demo:1',
        status: 'partly-refunded',
        orderName: '1024',
        amount: euros(90),
        refunded: euros(20),
      }),
      paymentMother.build({ id: 'demo:2', status: 'paid', orderName: '1025' }),
    ]);

    const link = await screen.findByRole('link', { name: 'For order 1024' });

    expect(link.getAttribute('href')).toBe(
      '/wheels/orders/refunds/refund/demo:1',
    );
    expect(screen.getByText('A part of €90')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('For order 1025')).toBeNull();
  });

  it('adds up what came back this year', async () => {
    const createdAt = new Date().toISOString();
    openPage([
      ...[90, 11].map((amount) =>
        paymentMother.build({
          status: 'refunded',
          amount: euros(amount),
          refunded: undefined,
          createdAt,
        }),
      ),
    ]);

    expect(await screen.findByText('€101')).toBeInstanceOf(HTMLElement);
  });

  it('says when there is nothing', async () => {
    openPage([]);

    expect(
      await screen.findByRole('heading', { name: 'No refunds' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again', async () => {
    const fake = openPage([], 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(await screen.findByText('No refunds')).toBeInstanceOf(HTMLElement);
  });

  function openPage(payments: readonly Payment[], refusal?: number) {
    TestBed.configureTestingModule({
      providers: [provideRefundsFakes({ payments }), provideRouter([])],
    });
    const fake = TestBed.inject(PaymentRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(RefundsPage);
    return fake;
  }
});
