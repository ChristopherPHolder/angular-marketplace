import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ExportsLinks } from '../exports-links/exports-links';

describe(ExportsLinks, () => {
  it('leads to the other pages, not to this one', async () => {
    mountExportsLinks('insights/exports');

    expect(
      await screen.findByRole('link', { name: 'Scheduled exports' }),
    ).toHaveProperty('pathname', '/wheels/insights/exports/scheduled-exports');
    expect(screen.queryByRole('link', { name: 'Exports' })).toBeNull();
  });

  function mountExportsLinks(current: string) {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels' }), provideRouter([])],
    });
    TestBed.createComponent(ExportsLinks, {
      bindings: [inputBinding('current', () => current)],
    });
  }
});
