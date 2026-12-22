import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { PaymentStatus } from '@marketplace/entities/payment/model';
import { EscrowProgress } from '../escrow-progress/escrow-progress';

describe(EscrowProgress, () => {
  it('shows the whole way with where it is now', async () => {
    mountEscrowProgress('authorized');

    expect(await screen.findByText('In progress')).toBeInstanceOf(HTMLElement);
    expect(await screen.findByText('Reserved')).toBeInstanceOf(HTMLElement);
    expect(await screen.findByText('Paid')).toBeInstanceOf(HTMLElement);
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  it('says only what happened when it left the usual way', async () => {
    mountEscrowProgress('partly-refunded');

    expect(await screen.findByText('Partly refunded')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.queryByText('Reserved')).toBeNull();
  });

  function mountEscrowProgress(status: PaymentStatus) {
    TestBed.createComponent(EscrowProgress, {
      bindings: [inputBinding('status', () => status)],
    });
  }
});
