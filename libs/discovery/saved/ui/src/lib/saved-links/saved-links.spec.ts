import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { SavedLinks } from '../saved-links/saved-links';

describe(SavedLinks, () => {
  it('leads to the other pages, not to this one', async () => {
    mountSavedLinks('discovery/saved');

    expect(
      await screen.findByRole('link', { name: 'Saved sellers' }),
    ).toHaveProperty('pathname', '/wheels/discovery/saved/saved-sellers');
    expect(screen.queryByRole('link', { name: 'Favourites' })).toBeNull();
  });

  function mountSavedLinks(current: string) {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels' }), provideRouter([])],
    });
    TestBed.createComponent(SavedLinks, {
      bindings: [inputBinding('current', () => current)],
    });
  }
});
