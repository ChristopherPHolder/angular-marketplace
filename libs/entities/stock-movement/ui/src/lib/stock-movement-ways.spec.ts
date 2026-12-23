import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { stockMovementMother } from '@marketplace/entities/stock-movement/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { StockMovementInspector } from './stock-movement-inspector/stock-movement-inspector';
import { StockMovementWays } from './stock-movement-ways/stock-movement-ways';

describe('ways of looking at stock movements', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = stockMovementMother.list(3);
    const fixture = TestBed.createComponent(StockMovementWays, {
      bindings: [inputBinding('stockMovements', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(8);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(StockMovementInspector, {
      bindings: [
        inputBinding('stockMovement', () => stockMovementMother.build()),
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
