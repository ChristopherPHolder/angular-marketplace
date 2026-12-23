import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ClientRepositoryFake,
  clientMother,
  provideClientRepositoryFake,
} from '@marketplace/entities/client/testing';
import { IncidentsStore } from './incidents-store';

describe(IncidentsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, clientFake } = createStore();
    clientFake.setClients(clientMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('counts the ones that fit', async () => {
    const { store, clientFake } = createStore();
    clientFake.setClients(clientMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path = 'markets/wheels/settings/platform/incidents/incidents';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('incidents'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('incidents', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideClientRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(IncidentsStore),
      api: TestBed.inject(ApiClientFake),
      clientFake: TestBed.inject(ClientRepositoryFake),
    };
  }
});
