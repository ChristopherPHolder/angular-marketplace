import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { supplierPriceMother } from '@marketplace/entities/supplier-price/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { SupplierPriceInspector } from './supplier-price-inspector/supplier-price-inspector';
import { SupplierPriceWays } from './supplier-price-ways/supplier-price-ways';

describe('ways of looking at supplier prices', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = supplierPriceMother.list(3);
    const fixture = TestBed.createComponent(SupplierPriceWays, {
      bindings: [inputBinding('supplierPrices', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(SupplierPriceInspector, {
      bindings: [
        inputBinding('supplierPrice', () => supplierPriceMother.build()),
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
