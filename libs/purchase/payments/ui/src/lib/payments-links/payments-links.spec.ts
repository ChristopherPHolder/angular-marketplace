import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { PaymentsLinks } from '../payments-links/payments-links';

describe(PaymentsLinks, () => {
  it('leads to the other pages, not to this one', async () => {
    mountPaymentsLinks('purchase/payments');

    expect(
      await screen.findByRole('link', { name: 'Add a payment method' }),
    ).toHaveProperty(
      'pathname',
      '/wheels/purchase/payments/add-a-payment-method',
    );
    expect(screen.queryByRole('link', { name: 'Payment methods' })).toBeNull();
  });

  function mountPaymentsLinks(current: string) {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels' }), provideRouter([])],
    });
    TestBed.createComponent(PaymentsLinks, {
      bindings: [inputBinding('current', () => current)],
    });
  }
});
