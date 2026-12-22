import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { PaymentStatus } from '@marketplace/entities/payment/model';
import { GiftCardsProgress } from '../gift-cards-progress/gift-cards-progress';

describe(GiftCardsProgress, () => {
  it('shows the whole way with where it is now', async () => {
    mountGiftCardsProgress('authorized');

    expect(await screen.findByText('In progress')).toBeInstanceOf(HTMLElement);
    expect(await screen.findByText('Reserved')).toBeInstanceOf(HTMLElement);
    expect(await screen.findByText('Paid')).toBeInstanceOf(HTMLElement);
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  it('says only what happened when it left the usual way', async () => {
    mountGiftCardsProgress('partly-refunded');

    expect(await screen.findByText('Partly refunded')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.queryByText('Reserved')).toBeNull();
  });

  function mountGiftCardsProgress(status: PaymentStatus) {
    TestBed.createComponent(GiftCardsProgress, {
      bindings: [inputBinding('status', () => status)],
    });
  }
});
