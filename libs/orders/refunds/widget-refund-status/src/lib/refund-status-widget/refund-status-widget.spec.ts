import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { paymentMother } from '@marketplace/entities/payment/testing';
import { provideRefundsFakes } from '@marketplace/orders/refunds/testing';
import { RefundStatusWidget } from './refund-status-widget';

const refund = (reference: string, orderId: string, createdAt: string) =>
  paymentMother.build({ reference, orderId, createdAt, status: 'refunded' });

describe(RefundStatusWidget, () => {
  it('shows the newest refund', async () => {
    mountRefundStatus();

    expect(await screen.findByText('P-2')).toBeTruthy();
    expect(screen.queryByText('P-1')).toBeNull();
  });

  it('shows the refund of the order the page is about', async () => {
    mountRefundStatus({ context: { orderId: 'demo:1' } });

    expect(await screen.findByText('P-1')).toBeTruthy();
    expect(screen.queryByText('P-2')).toBeNull();
  });

  function mountRefundStatus(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRefundsFakes({
          payments: [
            refund('P-1', 'demo:1', '2026-01-01T10:00:00Z'),
            refund('P-2', 'demo:2', '2026-03-01T10:00:00Z'),
          ],
        }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(RefundStatusWidget);
  }
});
