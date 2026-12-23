import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { paymentMother } from '@marketplace/entities/payment/testing';
import { screen } from '@testing-library/dom';
import { PaymentCard } from './payment-card/payment-card';
import { PaymentHighlight } from './payment-highlight/payment-highlight';
import { PaymentLabel } from './payment-label/payment-label';
import { PaymentRow } from './payment-row/payment-row';
import { PaymentTile } from './payment-tile/payment-tile';
import { provideRouter } from '@angular/router';

describe('the views of a payment', () => {
  it('shows a card with a link to it', async () => {
    mount(PaymentCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('In progress').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', PaymentRow],
    ['tile', PaymentTile],
  ])('shows the amount in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(PaymentLabel);

    expect(await screen.findByText('In progress')).toBeTruthy();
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
