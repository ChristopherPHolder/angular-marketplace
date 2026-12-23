import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  DeliveryAreaRepositoryFake,
  deliveryAreaMother,
  provideDeliveryAreaRepositoryFake,
} from '@marketplace/entities/delivery-area/testing';
import { DeliveryAreasStore } from './delivery-areas-store';

describe(DeliveryAreasStore, () => {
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

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideDeliveryAreaRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(DeliveryAreasStore),
      deliveryAreaFake: TestBed.inject(DeliveryAreaRepositoryFake),
    };
  }
});
