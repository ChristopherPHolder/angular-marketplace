import { TestBed } from '@angular/core/testing';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { StudioDraft } from '@marketplace/studio/markets/data-access';
import { provideMarketsFakes } from '@marketplace/studio/markets/testing';
import { TextsStore } from './texts-store';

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

describe(TextsStore, () => {
  it('knows every text of the app, and what this market says', async () => {
    const { store } = await openStore();

    expect(store.texts()).toEqual([
      { english: 'Bag', standard: 'Cart', own: 'Cart' },
      { english: 'Sign in', standard: 'Sign in', own: '' },
    ]);
  });

  it('gives a text back to the app', async () => {
    const { store, draft } = await openStore();

    store.say('Bag', ' ');

    expect(draft.configuration()?.texts).toEqual({});
  });

  it('finds words of the market nobody translated yet', async () => {
    const { store } = await openStore();

    expect(store.languages()).toMatchObject([
      { name: 'Deutsch', missing: ['Fresh kicks'] },
      { name: 'Español', missing: ['Fresh kicks', 'Search'] },
    ]);
  });

  it('keeps a translation in the draft', async () => {
    const { store, draft } = await openStore();

    store.translate('de', 'Fresh kicks', 'Frisch eingetroffen');

    expect(store.languages()[0].missing).toEqual([]);
    expect(draft.changes()).toEqual({
      translations: { de: { 'Fresh kicks': 'Frisch eingetroffen' } },
    });
  });

  async function openStore() {
    TestBed.configureTestingModule({
      providers: [provideMarketsFakes({ configuration: MARKET })],
    });
    TestBed.inject(ApiClientFake)
      .onGet('markets/sneakers/texts/en', { texts: { Bag: 'Cart' } })
      .onGet('markets/sneakers/texts/de', { texts: GERMAN })
      .onGet('markets/sneakers/texts/es', { texts: KINDS });
    const store = TestBed.inject(TextsStore);
    const draft = TestBed.inject(StudioDraft);
    await expect.poll(() => store.texts()).not.toEqual([]);
    return { store, draft };
  }
});
