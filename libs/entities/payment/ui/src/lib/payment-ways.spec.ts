import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { paymentMother } from '@marketplace/entities/payment/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { PaymentInspector } from './payment-inspector/payment-inspector';
import { PaymentWays } from './payment-ways/payment-ways';

describe('ways of looking at payments', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = paymentMother.list(3);
    const fixture = TestBed.createComponent(PaymentWays, {
      bindings: [inputBinding('payments', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(PaymentInspector, {
      bindings: [
        inputBinding('payment', () => paymentMother.build()),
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
