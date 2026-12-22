import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { BenchmarksLinks } from '../benchmarks-links/benchmarks-links';

describe(BenchmarksLinks, () => {
  it('leads to the other pages, not to this one', async () => {
    mountBenchmarksLinks('insights/benchmarks');

    expect(
      await screen.findByRole('link', { name: 'Price position' }),
    ).toHaveProperty('pathname', '/wheels/insights/benchmarks/price-position');
    expect(
      screen.queryByRole('link', { name: 'Compare with similar sellers' }),
    ).toBeNull();
  });

  function mountBenchmarksLinks(current: string) {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels' }), provideRouter([])],
    });
    TestBed.createComponent(BenchmarksLinks, {
      bindings: [inputBinding('current', () => current)],
    });
  }
});
