import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { subscriptionMother } from '@marketplace/entities/subscription/testing';
import { screen } from '@testing-library/dom';
import { SubscriptionCard } from './subscription-card/subscription-card';
import { SubscriptionLabel } from './subscription-label/subscription-label';
import { SubscriptionRow } from './subscription-row/subscription-row';
import { provideRouter } from '@angular/router';

describe('the views of a subscription', () => {
  it('shows a card with a link to it', async () => {
    mount(SubscriptionCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet: Eastmere' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Trying it').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', SubscriptionRow]])(
    'shows the amount in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect(
        (await screen.findAllByText('Comet: Eastmere')).length,
      ).toBeGreaterThan(0);
      expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(SubscriptionLabel);

    expect(await screen.findByText('Trying it')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const subscription = subscriptionMother.build({
    ...{
      id: 'demo:1',
      planName: 'Comet',
      userName: 'Eastmere',
      status: 'trial',
    },

    price: { amount: 120, currency: 'EUR' },
    nextAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [
    inputBinding('subscription', () => subscription),
  ];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
