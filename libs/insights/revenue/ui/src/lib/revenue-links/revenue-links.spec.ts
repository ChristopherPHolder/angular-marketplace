import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { RevenueLinks } from '../revenue-links/revenue-links';

describe(RevenueLinks, () => {
  it('leads to the other pages, not to this one', async () => {
    mountRevenueLinks('insights/revenue');

    expect(
      await screen.findByRole('link', { name: 'Revenue by listing' }),
    ).toHaveProperty('pathname', '/wheels/insights/revenue/revenue-by-listing');
    expect(screen.queryByRole('link', { name: 'Revenue' })).toBeNull();
  });

  function mountRevenueLinks(current: string) {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels' }), provideRouter([])],
    });
    TestBed.createComponent(RevenueLinks, {
      bindings: [inputBinding('current', () => current)],
    });
  }
});
