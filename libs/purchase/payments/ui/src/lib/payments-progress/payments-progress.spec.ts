import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { PaymentStatus } from '@marketplace/entities/payment/model';
import { PaymentsProgress } from '../payments-progress/payments-progress';

describe(PaymentsProgress, () => {
  it('shows the whole way with where it is now', async () => {
    mountPaymentsProgress('authorized');

    expect(await screen.findByText('In progress')).toBeInstanceOf(HTMLElement);
    expect(await screen.findByText('Reserved')).toBeInstanceOf(HTMLElement);
    expect(await screen.findByText('Paid')).toBeInstanceOf(HTMLElement);
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  it('says only what happened when it left the usual way', async () => {
    mountPaymentsProgress('partly-refunded');

    expect(await screen.findByText('Partly refunded')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.queryByText('Reserved')).toBeNull();
  });

  function mountPaymentsProgress(status: PaymentStatus) {
    TestBed.createComponent(PaymentsProgress, {
      bindings: [inputBinding('status', () => status)],
    });
  }
});
