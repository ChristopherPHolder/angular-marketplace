import { TestBed } from '@angular/core/testing';
import { ContractsStore } from '@marketplace/purchase/contracts/data-access';
import { contractMother } from './contract.mother';
import { provideContractsFakes } from './provide-contracts-fakes';

describe(provideContractsFakes, () => {
  it('has an order for every contract, and the other way round', async () => {
    const contract = contractMother.signed();
    TestBed.configureTestingModule({
      providers: [provideContractsFakes([contract])],
    });
    const store = TestBed.inject(ContractsStore);

    const [newest, found] = TestBed.runInInjectionContext(() => [
      store.newest(),
      store.contract(() => contract.id),
    ]);

    await expect
      .poll(() => newest.value())
      .toMatchObject({
        items: [{ id: contract.id }],
      });
    await expect.poll(() => found.value()).toEqual(contract);
  });
});
