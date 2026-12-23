import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideOrderRepositoryFake } from '@marketplace/entities/order/testing';
import { ContractsStore } from './contracts-store';

const PATH = 'markets/wheels/areas/purchase/contracts/demo:7';

describe(ContractsStore, () => {
  it('loads nothing until it knows which one', async () => {
    const { store, api } = createStore();

    const contract = TestBed.runInInjectionContext(() =>
      store.contract(() => undefined),
    );
    await TestBed.tick();

    expect(contract.hasValue()).toBe(false);
    expect(api.writes).toEqual([]);
  });

  it('signs, and adds what is missing', async () => {
    const { store, api } = createStore();
    api
      .onPost(`${PATH}/signatures`, { id: 'demo:7' })
      .onPost(`${PATH}/additions`, { id: 'demo:7' });

    await store.sign('demo:7', { name: 'Ada', place: 'Eastmere' });
    await store.add('demo:7', 'With both keys');

    expect(api.writes).toMatchObject([
      { path: `${PATH}/signatures`, body: { name: 'Ada', place: 'Eastmere' } },
      { path: `${PATH}/additions`, body: { text: 'With both keys' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideOrderRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ContractsStore),
      api: TestBed.inject(ApiClientFake),
    };
  }
});
