import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ConversionLinks } from '../conversion-links/conversion-links';

describe(ConversionLinks, () => {
  it('leads to the other pages, not to this one', async () => {
    mountConversionLinks('insights/conversion');

    expect(
      await screen.findByRole('link', { name: 'Drop-off' }),
    ).toHaveProperty('pathname', '/wheels/insights/conversion/drop-off');
    expect(screen.queryByRole('link', { name: 'Sales funnel' })).toBeNull();
  });

  function mountConversionLinks(current: string) {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels' }), provideRouter([])],
    });
    TestBed.createComponent(ConversionLinks, {
      bindings: [inputBinding('current', () => current)],
    });
  }
});
