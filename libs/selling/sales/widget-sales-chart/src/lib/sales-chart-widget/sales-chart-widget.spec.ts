import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideWidget } from '@marketplace/core/widgets/util';
import { orderMother } from '@marketplace/entities/order/testing';
import { provideSalesFakes } from '@marketplace/selling/sales/testing';
import { SalesChartWidget } from './sales-chart-widget';

describe(SalesChartWidget, () => {
  it('adds up what came in, and compares it with the time before', async () => {
    mountChart([sold(100, 2), sold(50, 3), sold(120, 40)]);

    expect(await screen.findByText('€150')).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('2 orders')).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('More than before')).toBeInstanceOf(HTMLElement);
  });

  it('looks at a shorter time', async () => {
    mountChart([sold(100, 2), sold(50, 20)]);
    await screen.findByText('€150');

    await userEvent.click(screen.getByRole('radio', { name: '7 days' }));

    expect(await screen.findByText('1 order')).toBeInstanceOf(HTMLElement);
  });

  it('says so when nothing was sold', async () => {
    mountChart([]);

    expect(await screen.findByText('Nothing sold in this time')).toBeInstanceOf(
      HTMLElement,
    );
  });

  const sold = (amount: number, daysAgo: number) =>
    orderMother.build({
      id: `demo:${amount}`,
      status: 'paid',
      subtotal: { amount, currency: 'EUR' },
      placedAt: new Date(Date.now() - daysAgo * 86_400_000).toISOString(),
    });

  function mountChart(orders: ReturnType<typeof sold>[]) {
    TestBed.configureTestingModule({
      providers: [
        provideSalesFakes({ orders }),
        provideWidget({ options: {}, context: {} }),
      ],
    });
    TestBed.createComponent(SalesChartWidget);
  }
});
