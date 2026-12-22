import { Binding, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { orderMother } from '@marketplace/entities/order/testing';
import { OrderChoice } from './order-choice';

describe(OrderChoice, () => {
  it('leads on with the order that was chosen', async () => {
    mount();

    const link = await screen.findByRole('link', { name: 'Lamp, Chair' });

    expect(link.getAttribute('href')).toBe(
      '/orbit/orders/returns?orderId=demo:4',
    );
  });

  it('says how long there is still time, where it matters', async () => {
    mount(inputBinding('until', () => () => '2026-03-20T12:00:00Z'));

    expect(await screen.findByText(/until .*20/)).toBeInstanceOf(HTMLElement);
  });
});

function mount(...more: Binding[]) {
  const [line] = orderMother.build().lines;
  const order = orderMother.build({
    id: 'demo:4',
    lines: ['Lamp', 'Chair'].map((listingName) => ({ ...line, listingName })),
  });
  TestBed.configureTestingModule({
    providers: [provideMarket({ market: 'orbit' }), provideRouter([])],
  });
  TestBed.createComponent(OrderChoice, {
    bindings: [
      inputBinding('orders', () => [order]),
      inputBinding('path', () => 'orders/returns'),
      ...more,
    ],
  });
}
