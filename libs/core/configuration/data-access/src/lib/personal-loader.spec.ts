import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { PersonalStore } from '@marketplace/core/configuration/util';
import { Session } from '@marketplace/core/session/util';
import {
  BrowserStorageFake,
  provideBrowserStorageFake,
} from '@marketplace/core/storage/testing';
import { PersonalLoader } from './personal-loader';

describe(PersonalLoader, () => {
  it('keeps a visitor’s choice in the browser, and asks nothing of the server', async () => {
    const { store, storage, api } = start();
    await expect.poll(() => store.layers().market).toEqual({});

    store.choose('display', { density: 'compact' });

    expect(storage.get('personal:sneakers')).toEqual({
      display: { density: 'compact' },
    });
    expect(api.writes).toEqual([]);
  });

  it('forgets a person’s layers once they sign out', async () => {
    const { store, session } = start();
    session.use({ id: 'demo:1', name: 'Ada', permissions: [] });
    await expect.poll(() => store.groupIds()).toEqual(['trade']);

    session.use(undefined);

    await expect.poll(() => store.layers().groups).toEqual([]);
  });

  function start() {
    let isSignedIn = false;
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'sneakers' }),
        provideApiClientFake(),
        provideBrowserStorageFake(),
        PersonalLoader,
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    const session = TestBed.inject(Session);
    api.onGet('markets/sneakers/personal', () => {
      isSignedIn = session.user() !== undefined;
      return {
        market: {},
        groups: isSignedIn ? [{ id: 'trade', label: 'T', values: {} }] : [],
        person: {},
      };
    });
    TestBed.inject(PersonalLoader);
    return {
      api,
      session,
      store: TestBed.inject(PersonalStore),
      storage: TestBed.inject(BrowserStorageFake),
    };
  }
});
