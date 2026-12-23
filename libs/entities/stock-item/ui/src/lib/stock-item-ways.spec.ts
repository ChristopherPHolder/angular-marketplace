import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { stockItemMother } from '@marketplace/entities/stock-item/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { StockItemInspector } from './stock-item-inspector/stock-item-inspector';
import { StockItemWays } from './stock-item-ways/stock-item-ways';

describe('ways of looking at stock', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = stockItemMother.list(3);
    const fixture = TestBed.createComponent(StockItemWays, {
      bindings: [inputBinding('stockItems', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(StockItemInspector, {
      bindings: [
        inputBinding('stockItem', () => stockItemMother.build()),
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
