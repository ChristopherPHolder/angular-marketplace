import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  CarrierRepositoryFake,
  carrierMother,
  provideCarrierRepositoryFake,
} from '@marketplace/entities/carrier/testing';
import { provideContractRepositoryFake } from '@marketplace/entities/contract/testing';
import { CarriersStore } from './carriers-store';

describe(CarriersStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, carrierFake } = createStore();
    carrierFake.setCarriers(carrierMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.carriers(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.carriers(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideCarrierRepositoryFake(),
        provideContractRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(CarriersStore),
      carrierFake: TestBed.inject(CarrierRepositoryFake),
    };
  }
});
