import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { orderMother } from '@marketplace/entities/order/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { OrderInspector } from './order-inspector/order-inspector';
import { OrderWays } from './order-ways/order-ways';

describe('ways of looking at orders', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = orderMother.list(3);
    const fixture = TestBed.createComponent(OrderWays, {
      bindings: [inputBinding('orders', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(OrderInspector, {
      bindings: [
        inputBinding('order', () => orderMother.build()),
        inputBinding('editable', () => true),
      ],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(5);
  });
});
