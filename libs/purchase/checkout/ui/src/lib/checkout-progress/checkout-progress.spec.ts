import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { OrderStatus } from '@marketplace/entities/order/model';
import { CheckoutProgress } from '../checkout-progress/checkout-progress';

describe(CheckoutProgress, () => {
  it('shows the whole way with where it is now', async () => {
    mountCheckoutProgress('paid');

    expect(await screen.findByText('Ordered')).toBeInstanceOf(HTMLElement);
    expect(await screen.findByText('Paid')).toBeInstanceOf(HTMLElement);
    expect(await screen.findByText('Being prepared')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.getAllByRole('listitem')).toHaveLength(5);
  });

  it('says only what happened when it left the usual way', async () => {
    mountCheckoutProgress('ready');

    expect(await screen.findByText('Ready for pickup')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.queryByText('Paid')).toBeNull();
  });

  function mountCheckoutProgress(status: OrderStatus) {
    TestBed.createComponent(CheckoutProgress, {
      bindings: [inputBinding('status', () => status)],
    });
  }
});
