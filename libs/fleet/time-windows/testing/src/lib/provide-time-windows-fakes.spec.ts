import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { DeliveryAreaRepository } from '@marketplace/entities/delivery-area/data-access';
import {
  DeliveryAreaRepositoryFake,
  deliveryAreaMother,
} from '@marketplace/entities/delivery-area/testing';
import { TimeWindowsStore } from '@marketplace/fleet/time-windows/data-access';
import { provideTimeWindowsFakes } from './provide-time-windows-fakes';

describe(provideTimeWindowsFakes, () => {
  it('starts with a few delivery areas', async () => {
    TestBed.configureTestingModule({
      providers: [provideTimeWindowsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(TimeWindowsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideTimeWindowsFakes({
          deliveryAreas: [deliveryAreaMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(DeliveryAreaRepositoryFake).getDeliveryAreas(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideTimeWindowsFakes()] });
    TestBed.inject(DeliveryAreaRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(DeliveryAreaRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
