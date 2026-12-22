import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { GiftCardsLinks } from '../gift-cards-links/gift-cards-links';

describe(GiftCardsLinks, () => {
  it('leads to the other pages, not to this one', async () => {
    mountGiftCardsLinks('purchase/gift-cards');

    expect(
      await screen.findByRole('link', { name: 'Redeem a gift card' }),
    ).toHaveProperty(
      'pathname',
      '/wheels/purchase/gift-cards/redeem-a-gift-card',
    );
    expect(screen.queryByRole('link', { name: 'Buy a gift card' })).toBeNull();
  });

  function mountGiftCardsLinks(current: string) {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels' }), provideRouter([])],
    });
    TestBed.createComponent(GiftCardsLinks, {
      bindings: [inputBinding('current', () => current)],
    });
  }
});
