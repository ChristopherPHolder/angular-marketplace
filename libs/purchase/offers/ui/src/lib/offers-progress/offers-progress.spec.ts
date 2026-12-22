import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { OfferStatus } from '@marketplace/entities/offer/model';
import { OffersProgress } from '../offers-progress/offers-progress';

describe(OffersProgress, () => {
  it('shows the whole way with where it is now', async () => {
    mountOffersProgress('countered');

    expect(await screen.findByText('Waiting for an answer')).toBeInstanceOf(
      HTMLElement,
    );
    expect(await screen.findByText('Counter-offer')).toBeInstanceOf(
      HTMLElement,
    );
    expect(await screen.findByText('Accepted')).toBeInstanceOf(HTMLElement);
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
  });

  it('says only what happened when it left the usual way', async () => {
    mountOffersProgress('declined');

    expect(await screen.findByText('Declined')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('Counter-offer')).toBeNull();
  });

  function mountOffersProgress(status: OfferStatus) {
    TestBed.createComponent(OffersProgress, {
      bindings: [inputBinding('status', () => status)],
    });
  }
});
