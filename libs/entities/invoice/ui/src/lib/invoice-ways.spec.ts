import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { invoiceMother } from '@marketplace/entities/invoice/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { InvoiceInspector } from './invoice-inspector/invoice-inspector';
import { InvoiceWays } from './invoice-ways/invoice-ways';

describe('ways of looking at invoices', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = invoiceMother.list(3);
    const fixture = TestBed.createComponent(InvoiceWays, {
      bindings: [inputBinding('invoices', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(InvoiceInspector, {
      bindings: [
        inputBinding('invoice', () => invoiceMother.build()),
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
