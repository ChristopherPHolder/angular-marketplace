import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { WantedLinks } from '../wanted-links/wanted-links';

describe(WantedLinks, () => {
  it('leads to the other pages, not to this one', async () => {
    mountWantedLinks('search/wanted');

    expect(
      await screen.findByRole('link', { name: 'Post a wanted ad' }),
    ).toHaveProperty('pathname', '/wheels/search/wanted/post-a-wanted-ad');
    expect(screen.queryByRole('link', { name: 'Wanted ads' })).toBeNull();
  });

  function mountWantedLinks(current: string) {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels' }), provideRouter([])],
    });
    TestBed.createComponent(WantedLinks, {
      bindings: [inputBinding('current', () => current)],
    });
  }
});
