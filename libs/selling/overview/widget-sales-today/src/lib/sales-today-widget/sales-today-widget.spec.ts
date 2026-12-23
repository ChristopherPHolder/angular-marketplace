import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideWidget } from '@marketplace/core/widgets/util';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import { provideOverviewFakes } from '@marketplace/selling/overview/testing';
import { SalesTodayWidget } from './sales-today-widget';

describe(SalesTodayWidget, () => {
  it('shows what came in, and what was sold last', async () => {
    mountToday();

    expect(await screen.findByText('€80')).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('1 order')).toBeInstanceOf(HTMLElement);
  });

  it('says when it can’t know', async () => {
    mountToday({ isDown: true });

    expect(
      await screen.findByText('We couldn’t load your sales'),
    ).toBeInstanceOf(HTMLElement);
  });

  function mountToday({ isDown = false } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideOverviewFakes({
          orders: [
            orderMother.build({
              id: 'demo:1',
              status: 'paid',
              subtotal: { amount: 80, currency: 'EUR' },
              placedAt: new Date().toISOString(),
            }),
          ],
        }),
        provideWidget({ options: {}, context: {} }),
      ],
    });
    if (isDown) TestBed.inject(OrderRepositoryFake).refuse(500);
    TestBed.createComponent(SalesTodayWidget);
  }
});
