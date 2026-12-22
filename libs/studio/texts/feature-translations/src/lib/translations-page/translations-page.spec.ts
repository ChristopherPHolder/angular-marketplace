import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ApiClientFake } from '@marketplace/core/api/testing';
import {
  StudioBackendFake,
  provideMarketsFakes,
} from '@marketplace/studio/markets/testing';
import { TranslationsPage } from './translations-page';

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

describe(TranslationsPage, () => {
  it('translates what the market wrote, missing words first', async () => {
    open();
    const [first, second] = await screen.findAllByRole('textbox');
    expect(first).toBe(screen.getByRole('textbox', { name: 'Fresh kicks' }));
    expect(second).toHaveProperty('value', 'Suche');

    await userEvent.type(first, 'Frisch eingetroffen{Tab}');
    await screen.findByText('5 of 5 done');
    await userEvent.click(
      screen.getByRole('button', { name: 'Save the draft' }),
    );

    await expect
      .poll(() => TestBed.inject(StudioBackendFake).saved.translations)
      .toEqual({ de: { 'Fresh kicks': 'Frisch eingetroffen' } });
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
    TestBed.createComponent(TranslationsPage);
  }
});
