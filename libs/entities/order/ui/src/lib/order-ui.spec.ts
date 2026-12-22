import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { orderMother } from '@marketplace/entities/order/testing';
import { screen } from '@testing-library/dom';
import { OrderCard } from './order-card/order-card';
import { OrderLabel } from './order-label/order-label';
import { OrderSkeleton } from './order-skeleton/order-skeleton';
import { OrderTile } from './order-tile/order-tile';
import { provideRouter } from '@angular/router';

describe('the views of an order', () => {
  it('shows a card with a link to it', async () => {
    mount(OrderCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Ordered').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['tile', OrderTile]])(
    'shows the amount in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
      expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(OrderLabel);

    expect(await screen.findByText('Ordered')).toBeTruthy();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(OrderSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading orders');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const order = orderMother.build({
    ...{ id: 'demo:1', number: 'Comet', status: 'placed' },

    total: { amount: 120, currency: 'EUR' },
    placedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('order', () => order)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
