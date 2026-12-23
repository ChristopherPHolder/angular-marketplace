import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  DeliveryAreaRepositoryFake,
  deliveryAreaMother,
  provideDeliveryAreaRepositoryFake,
} from '@marketplace/entities/delivery-area/testing';
import { provideRateCardRepositoryFake } from '@marketplace/entities/rate-card/testing';
import { ZonesStore } from './zones-store';

describe(ZonesStore, () => {
  it('lists again after something was removed', async () => {
    const { store, deliveryAreaFake } = createStore();
    deliveryAreaFake.setDeliveryAreas(deliveryAreaMother.list(3));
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
      store.steps(deliveryAreaMother.build({ status: 'active' })),
    ).toContainEqual({ value: 'paused', label: 'Pause' });
  });

  it('takes a step', async () => {
    const { store, deliveryAreaFake } = createStore();
    const deliveryArea = deliveryAreaMother.build({ status: 'active' });
    deliveryAreaFake.setDeliveryAreas([deliveryArea]);

    await expect(store.move(deliveryArea, 'paused')).resolves.toMatchObject({
      status: 'paused',
    });

    expect(deliveryAreaFake.getDeliveryAreas()).toMatchObject([
      { status: 'paused' },
    ]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'exclude-an-address',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'shipping-desk/zones/exclude-an-address',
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
        provideDeliveryAreaRepositoryFake(),
        provideRateCardRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ZonesStore),
      api: TestBed.inject(ApiClientFake),
      deliveryAreaFake: TestBed.inject(DeliveryAreaRepositoryFake),
    };
  }
});
