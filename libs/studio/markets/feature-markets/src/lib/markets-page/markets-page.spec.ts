import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { provideMarketsFakes } from '@marketplace/studio/markets/testing';
import { MarketsPage } from './markets-page';

describe(MarketsPage, () => {
  it('leads to the studio of every market', async () => {
    openPage();

    const link = await screen.findByRole('link', { name: /Hearth/ });

    expect(link.getAttribute('href')).toBe(
      '/homes/studio/markets/market-settings',
    );
    expect(
      screen
        .getByRole('link', { name: /Sole Trade.*You are here/ })
        .getAttribute('aria-current'),
    ).toBe('true');
  });

  it('leads on with those that somebody is still setting up', async () => {
    openPage(undefined, (api) =>
      api.onGet('unopened-markets', [
        { market: 'boats', name: 'Old Boats', description: '', theme: {} },
      ]),
    );

    const link = await screen.findByRole('link', {
      name: /Old Boats.*Being set up/,
    });

    expect(link.getAttribute('href')).toBe('/boats/studio/markets/set-up');
  });

  it('opens new ones only for people who may', async () => {
    openPage(['studio.markets.view']);

    await screen.findByRole('link', { name: /Hearth/ });

    expect(screen.queryByRole('link', { name: 'Create a market' })).toBeNull();
  });

  it('can try again', async () => {
    openPage();
    TestBed.inject(ApiClientFake).fail('GET', 'markets');

    await screen.findByRole('button', { name: /again/i });
  });

  function openPage(
    permissions?: readonly string[],
    prepare?: (api: ApiClientFake) => void,
  ) {
    TestBed.configureTestingModule({
      providers: [provideMarketsFakes({ permissions }), provideRouter([])],
    });
    prepare?.(TestBed.inject(ApiClientFake));
    TestBed.createComponent(MarketsPage);
  }
});
