import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { orderMother } from '@marketplace/entities/order/testing';
import { provideCheckoutFakes } from '@marketplace/purchase/checkout/testing';
import { OrderSummaryWidget } from '../order-summary-widget/order-summary-widget';

const order = orderMother.build({
  id: 'demo:1',
  lines: [
    {
      listingId: 'demo:3',
      listingName: 'Desk lamp',
      quantity: 2,
      price: { amount: 45, currency: 'EUR' },
    },
  ],
  subtotal: { amount: 90, currency: 'EUR' },
  delivery: { amount: 0, currency: 'EUR' },
  tax: { amount: 14, currency: 'EUR' },
  total: { amount: 90, currency: 'EUR' },
  addressName: '12 Harbour Street',
});

describe(OrderSummaryWidget, () => {
  it('says what it comes to, and where it goes', async () => {
    mountOrderSummary();
    const total = await screen.findByText('Total');

    expect(total.nextElementSibling?.textContent.trim()).toBe('€90');
    expect(screen.getByText('12 Harbour Street')).toBeInstanceOf(HTMLElement);
  });

  it('says so when delivery is free', async () => {
    mountOrderSummary();

    expect(
      (
        await screen.findByText('Delivery')
      ).nextElementSibling?.textContent.trim(),
    ).toBe('Free');
  });

  function mountOrderSummary(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { orderId: 'demo:1' }, ...placed }),
        provideCheckoutFakes({ orders: [order] }),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(OrderSummaryWidget);
  }
});
