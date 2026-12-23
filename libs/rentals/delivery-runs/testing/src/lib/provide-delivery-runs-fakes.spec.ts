import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { RouteRepository } from '@marketplace/entities/route/data-access';
import {
  RouteRepositoryFake,
  routeMother,
} from '@marketplace/entities/route/testing';
import { DeliveryRunsStore } from '@marketplace/rentals/delivery-runs/data-access';
import { provideDeliveryRunsFakes } from './provide-delivery-runs-fakes';

describe(provideDeliveryRunsFakes, () => {
  it('starts with a few rounds', async () => {
    TestBed.configureTestingModule({
      providers: [provideDeliveryRunsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(DeliveryRunsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideDeliveryRunsFakes({
          routes: [routeMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(RouteRepositoryFake).getRoutes()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideDeliveryRunsFakes()] });
    TestBed.inject(RouteRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(RouteRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
