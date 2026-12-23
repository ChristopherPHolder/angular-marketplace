import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Order } from '@marketplace/entities/order/model';
import { orderMother } from '@marketplace/entities/order/testing';
import { TodayFigures } from './today-figures';

describe(TodayFigures, () => {
  it('compares today with what is usual at this hour', () => {
    showToday([sold(60, 0), sold(80, 7)]);

    expect(screen.getByText('€60')).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('Usual at this hour: €20')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('has a kind word before the first sale', () => {
    showToday([]);

    expect(screen.getByText('Your first sale will stand here.')).toBeInstanceOf(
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

  function showToday(orders: readonly Order[]) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideMarket({ market: 'wheels', currency: 'EUR' }),
      ],
    });
    TestBed.createComponent(TodayFigures, {
      bindings: [inputBinding('orders', () => orders)],
    }).detectChanges();
  }
});
