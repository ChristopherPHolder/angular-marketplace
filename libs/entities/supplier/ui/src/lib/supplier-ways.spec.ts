import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { supplierMother } from '@marketplace/entities/supplier/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { SupplierInspector } from './supplier-inspector/supplier-inspector';
import { SupplierWays } from './supplier-ways/supplier-ways';

describe('ways of looking at suppliers', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = supplierMother.list(3);
    const fixture = TestBed.createComponent(SupplierWays, {
      bindings: [inputBinding('suppliers', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(11);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(SupplierInspector, {
      bindings: [
        inputBinding('supplier', () => supplierMother.build()),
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
