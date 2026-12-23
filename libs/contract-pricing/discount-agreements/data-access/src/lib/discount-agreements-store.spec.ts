import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ContractRepositoryFake,
  contractMother,
  provideContractRepositoryFake,
} from '@marketplace/entities/contract/testing';
import { providePromotionRepositoryFake } from '@marketplace/entities/promotion/testing';
import { DiscountAgreementsStore } from './discount-agreements-store';

describe(DiscountAgreementsStore, () => {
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
      store.steps(contractMother.build({ status: 'signed' })),
    ).toContainEqual({ value: 'ended', label: 'End it', isFinal: true });
    expect(store.steps(contractMother.build({ status: 'draft' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, contractFake } = createStore();
    const contract = contractMother.build({ status: 'signed' });
    contractFake.setContracts([contract]);

    await expect(store.move(contract, 'ended')).resolves.toMatchObject({
      status: 'ended',
    });

    expect(contractFake.getContracts()).toMatchObject([{ status: 'ended' }]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideContractRepositoryFake(),
        providePromotionRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(DiscountAgreementsStore),
      contractFake: TestBed.inject(ContractRepositoryFake),
    };
  }
});
