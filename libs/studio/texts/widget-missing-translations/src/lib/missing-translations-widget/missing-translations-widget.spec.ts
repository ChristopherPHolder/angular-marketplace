import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { provideMarketsFakes } from '@marketplace/studio/markets/testing';
import { MissingTranslationsWidget } from './missing-translations-widget';

const MARKET = {
  navigation: [
    { label: 'Fresh kicks', path: 'search' },
    { label: 'Search', path: 'search' },
  ],
  catalog: {},
  pages: {},
  texts: { Bag: 'Cart' },
};
const KINDS = { Sneaker: 'Sneaker', Size: '…', Color: '…' };
const GERMAN = {
  ...KINDS,
  Bag: 'Warenkorb',
  Search: 'Suche',
  'Sign in': 'Anmelden',
};

describe(MissingTranslationsWidget, () => {
  it('counts and names what is missing', async () => {
    open();

    const heading = await screen.findByRole('heading', { level: 3 });
    expect(heading.textContent).toContain('3 missing translations');
    expect(
      screen.getAllByRole('listitem').map(({ textContent }) => textContent),
    ).toEqual(['Fresh kicks', 'Fresh kicks', 'Search']);
  });

  function open() {
    TestBed.configureTestingModule({
      providers: [
        provideMarketsFakes({ configuration: MARKET }),
        provideRouter([]),
      ],
    });
    TestBed.inject(ApiClientFake)
      .onGet('markets/sneakers/texts/en', { texts: { Bag: 'Cart' } })
      .onGet('markets/sneakers/texts/de', { texts: GERMAN })
      .onGet('markets/sneakers/texts/es', { texts: KINDS });
    TestBed.createComponent(MissingTranslationsWidget);
  }
});
