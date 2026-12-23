import { TestBed } from '@angular/core/testing';
import { DeliveryAreaRepository } from '@marketplace/entities/delivery-area/data-access';
import {
  DeliveryAreaRepositoryFake,
  deliveryAreaMother,
} from '@marketplace/entities/delivery-area/testing';
import { DeliveryAreasStore } from '@marketplace/fleet/delivery-areas/data-access';
import { provideDeliveryAreasFakes } from './provide-delivery-areas-fakes';

describe(provideDeliveryAreasFakes, () => {
  it('starts with a few delivery areas', async () => {
    TestBed.configureTestingModule({
      providers: [provideDeliveryAreasFakes()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(DeliveryAreasStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideDeliveryAreasFakes({
          deliveryAreas: [deliveryAreaMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(DeliveryAreaRepositoryFake).getDeliveryAreas(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideDeliveryAreasFakes()],
    });
    TestBed.inject(DeliveryAreaRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(DeliveryAreaRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
