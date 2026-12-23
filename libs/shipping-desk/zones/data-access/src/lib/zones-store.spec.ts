import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  DeliveryAreaRepositoryFake,
  deliveryAreaMother,
  provideDeliveryAreaRepositoryFake,
} from '@marketplace/entities/delivery-area/testing';
import { provideRateCardRepositoryFake } from '@marketplace/entities/rate-card/testing';
import { ZonesStore } from './zones-store';

describe(ZonesStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, deliveryAreaFake } = createStore();
    deliveryAreaFake.setDeliveryAreas(deliveryAreaMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.deliveryAreas(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.deliveryAreas(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideDeliveryAreaRepositoryFake(),
        provideRateCardRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ZonesStore),
      deliveryAreaFake: TestBed.inject(DeliveryAreaRepositoryFake),
    };
  }
});
