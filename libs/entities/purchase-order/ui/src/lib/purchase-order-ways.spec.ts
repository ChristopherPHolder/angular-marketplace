import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { purchaseOrderMother } from '@marketplace/entities/purchase-order/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { PurchaseOrderInspector } from './purchase-order-inspector/purchase-order-inspector';
import { PurchaseOrderWays } from './purchase-order-ways/purchase-order-ways';

describe('ways of looking at purchase orders', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = purchaseOrderMother.list(3);
    const fixture = TestBed.createComponent(PurchaseOrderWays, {
      bindings: [inputBinding('purchaseOrders', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(8);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(PurchaseOrderInspector, {
      bindings: [
        inputBinding('purchaseOrder', () => purchaseOrderMother.build()),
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
