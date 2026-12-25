import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { orderMother } from '@marketplace/entities/order/testing';
import { provideWarrantiesFakes } from '@marketplace/orders/warranties/testing';
import { WarrantyStatusWidget } from '../warranty-status-widget/warranty-status-widget';

const order = orderMother.build({
  id: 'demo:1',
  status: 'delivered',
  expectedAt: new Date(Date.now() - 300 * 86_400_000).toISOString(),
});

describe(WarrantyStatusWidget, () => {
  it('marks where this one stands', async () => {
    mountWarrantyStatus();

    const here = await screen.findByRole('listitem', { current: true });
    expect(here.textContent.trim()).toBe('Covered');
  });

  function mountWarrantyStatus(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { orderId: 'demo:1' }, ...placed }),
        provideWarrantiesFakes({ orders: [order] }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(WarrantyStatusWidget);
  }
});
