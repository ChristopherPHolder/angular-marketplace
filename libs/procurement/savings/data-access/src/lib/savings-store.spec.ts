import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ContractRepositoryFake,
  contractMother,
  provideContractRepositoryFake,
} from '@marketplace/entities/contract/testing';
import { provideMetricRepositoryFake } from '@marketplace/entities/metric/testing';
import { SavingsStore } from './savings-store';

describe(SavingsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, contractFake } = createStore();
    contractFake.setContracts(contractMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('counts the ones that fit', async () => {
    const { store, contractFake } = createStore();
    contractFake.setContracts(contractMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('log-a-saving', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'procurement/savings/log-a-saving',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideMetricRepositoryFake(),
        provideContractRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(SavingsStore),
      api: TestBed.inject(ApiClientFake),
      contractFake: TestBed.inject(ContractRepositoryFake),
    };
  }
});
