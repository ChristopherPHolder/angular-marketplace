import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { paymentMother } from '@marketplace/entities/payment/testing';
import { screen } from '@testing-library/dom';
import { PaymentCard } from './payment-card/payment-card';
import { PaymentLabel } from './payment-label/payment-label';
import { PaymentSkeleton } from './payment-skeleton/payment-skeleton';
import { provideRouter } from '@angular/router';

describe('the views of a payment', () => {
  it('shows a card with a link to it', async () => {
    mount(PaymentCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('In progress').length).toBeGreaterThan(0);
  });

  it('says where it stands', async () => {
    mount(PaymentLabel);

    expect(await screen.findByText('In progress')).toBeTruthy();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(PaymentSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading payments');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const payment = paymentMother.build({
    ...{ id: 'demo:1', reference: 'Comet', status: 'pending' },

    amount: { amount: 120, currency: 'EUR' },
    createdAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('payment', () => payment)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
