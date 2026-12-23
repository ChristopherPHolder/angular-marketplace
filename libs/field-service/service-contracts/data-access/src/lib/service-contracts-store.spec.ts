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
import { providePlanRepositoryFake } from '@marketplace/entities/plan/testing';
import { ServiceContractsStore } from './service-contracts-store';

describe(ServiceContractsStore, () => {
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

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(contractMother.build({ status: 'draft' })),
    ).toContainEqual({ value: 'cancelled', label: 'Cancel', isFinal: true });
    expect(store.steps(contractMother.build({ status: 'ended' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, contractFake } = createStore();
    const contract = contractMother.build({ status: 'draft' });
    contractFake.setContracts([contract]);

    await expect(store.move(contract, 'cancelled')).resolves.toMatchObject({
      status: 'cancelled',
    });

    expect(contractFake.getContracts()).toMatchObject([
      { status: 'cancelled' },
    ]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'log-an-entitlement-visit',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'field-service/service-contracts/log-an-entitlement-visit',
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
        provideContractRepositoryFake(),
        providePlanRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ServiceContractsStore),
      api: TestBed.inject(ApiClientFake),
      contractFake: TestBed.inject(ContractRepositoryFake),
    };
  }
});
