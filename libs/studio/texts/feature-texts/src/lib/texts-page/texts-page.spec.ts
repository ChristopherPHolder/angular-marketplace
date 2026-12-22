import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ApiClientFake } from '@marketplace/core/api/testing';
import {
  StudioBackendFake,
  provideMarketsFakes,
} from '@marketplace/studio/markets/testing';
import { TextsPage } from './texts-page';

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

describe(TextsPage, () => {
  it('finds a text, and says it another way', async () => {
    open();

    await userEvent.type(await screen.findByRole('searchbox'), 'sign');
    await userEvent.type(
      await screen.findByRole('textbox', { name: 'Sign in' }),
      'Come in{Tab}',
    );
    await userEvent.click(
      screen.getByRole('button', { name: 'Save the draft' }),
    );

    await expect
      .poll(() => TestBed.inject(StudioBackendFake).saved.texts)
      .toEqual({ Bag: 'Cart', 'Sign in': 'Come in' });
  });

  it('shows only what the market changed', async () => {
    open();

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Only my own words' }),
    );

    expect(screen.getAllByRole('textbox')).toHaveLength(1);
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
    TestBed.createComponent(TextsPage);
  }
});
