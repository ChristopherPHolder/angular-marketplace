import { TestBed } from '@angular/core/testing';
import { NavigationItem } from '@marketplace/core/configuration/util';
import { provideMarketsFakes } from '@marketplace/studio/markets/testing';
import { MenuStore } from './menu-store';

const HOME: NavigationItem = { label: 'Home', path: '', icon: 'home' };
const SAVED: NavigationItem = { label: 'Saved', path: 'discovery/saved' };

describe(MenuStore, () => {
  it('adds a page under its own name', async () => {
    const store = await openStore([SAVED]);

    store.add('');

    expect(store.items()).toEqual([
      SAVED,
      { label: 'Landing', path: '', module: 'discovery/landing' },
    ]);
  });

  it('keeps the words of a line that leads somewhere else', async () => {
    const store = await openStore([HOME, SAVED]);

    store.lead(1, '');

    expect(store.items()[1]).toEqual({
      label: 'Saved',
      path: '',
      module: 'discovery/landing',
    });
  });

  it('offers only pages that need nothing to open', async () => {
    const store = await openStore([]);

    expect(store.pages().map(({ label }) => label)).toEqual(['Landing']);
  });

  async function openStore(navigation: readonly NavigationItem[]) {
    TestBed.configureTestingModule({
      providers: [provideMarketsFakes({ configuration: { navigation } })],
    });
    const store = TestBed.inject(MenuStore);
    await expect.poll(() => store.isReady()).toBe(true);
    await expect.poll(() => store.items()).toEqual(navigation);
    return store;
  }
});
