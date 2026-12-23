import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { priceListMother } from '@marketplace/entities/price-list/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { PriceListInspector } from './price-list-inspector/price-list-inspector';
import { PriceListWays } from './price-list-ways/price-list-ways';

describe('ways of looking at price lists', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = priceListMother.list(3);
    const fixture = TestBed.createComponent(PriceListWays, {
      bindings: [inputBinding('priceLists', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(8);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(PriceListInspector, {
      bindings: [
        inputBinding('priceList', () => priceListMother.build()),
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
