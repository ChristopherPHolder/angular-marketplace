import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ClientRepositoryFake,
  clientMother,
  provideClientRepositoryFake,
} from '@marketplace/entities/client/testing';
import { provideMarketRepositoryFake } from '@marketplace/entities/market/testing';
import { ClientsStore } from './clients-store';

describe(ClientsStore, () => {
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

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(store.steps(clientMother.build({ status: 'trial' }))).toContainEqual(
      { value: 'active', label: 'Make active' },
    );
    expect(store.steps(clientMother.build({ status: 'ended' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, clientFake } = createStore();
    const client = clientMother.build({ status: 'trial' });
    clientFake.setClients([client]);

    await expect(store.move(client, 'active')).resolves.toMatchObject({
      status: 'active',
    });

    expect(clientFake.getClients()).toMatchObject([{ status: 'active' }]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideClientRepositoryFake(),
        provideMarketRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ClientsStore),
      clientFake: TestBed.inject(ClientRepositoryFake),
    };
  }
});
