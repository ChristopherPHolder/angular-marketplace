import { TestBed } from '@angular/core/testing';
import { RouteRepository } from '@marketplace/entities/route/data-access';
import {
  RouteRepositoryFake,
  routeMother,
} from '@marketplace/entities/route/testing';
import { RoutesStore } from '@marketplace/fleet/routes/data-access';
import { provideRoutesFakes } from './provide-routes-fakes';

describe(provideRoutesFakes, () => {
  it('starts with a few rounds', async () => {
    TestBed.configureTestingModule({ providers: [provideRoutesFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(RoutesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideRoutesFakes({ routes: [routeMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(RouteRepositoryFake).getRoutes()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideRoutesFakes()] });
    TestBed.inject(RouteRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(RouteRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
