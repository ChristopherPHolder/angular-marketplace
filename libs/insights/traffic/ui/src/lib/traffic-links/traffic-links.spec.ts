import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { TrafficLinks } from '../traffic-links/traffic-links';

describe(TrafficLinks, () => {
  it('leads to the other pages, not to this one', async () => {
    mountTrafficLinks('insights/traffic');

    expect(
      await screen.findByRole('link', { name: 'Traffic sources' }),
    ).toHaveProperty('pathname', '/wheels/insights/traffic/traffic-sources');
    expect(screen.queryByRole('link', { name: 'Traffic' })).toBeNull();
  });

  function mountTrafficLinks(current: string) {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels' }), provideRouter([])],
    });
    TestBed.createComponent(TrafficLinks, {
      bindings: [inputBinding('current', () => current)],
    });
  }
});
