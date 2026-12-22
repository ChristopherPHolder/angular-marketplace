import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { payoutMother } from '@marketplace/entities/payout/testing';
import { screen } from '@testing-library/dom';
import { PayoutCard } from './payout-card/payout-card';
import { PayoutLabel } from './payout-label/payout-label';
import { PayoutSkeleton } from './payout-skeleton/payout-skeleton';
import { provideRouter } from '@angular/router';

describe('the views of a payout', () => {
  it('shows a card with a link to it', async () => {
    mount(PayoutCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Planned').length).toBeGreaterThan(0);
  });

  it('says where it stands', async () => {
    mount(PayoutLabel);

    expect(await screen.findByText('Planned')).toBeTruthy();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(PayoutSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading payouts');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const payout = payoutMother.build({
    ...{ id: 'demo:1', reference: 'Comet', status: 'scheduled' },

    amount: { amount: 120, currency: 'EUR' },
    from: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('payout', () => payout)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
