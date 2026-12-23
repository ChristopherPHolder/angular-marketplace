import { TestBed } from '@angular/core/testing';
import { RouteRepository } from '@marketplace/entities/route/data-access';
import {
  RouteRepositoryFake,
  routeMother,
} from '@marketplace/entities/route/testing';
import { TodayStore } from '@marketplace/fleet/today/data-access';
import { provideTodayFakes } from './provide-today-fakes';

describe(provideTodayFakes, () => {
  it('starts with a few rounds', async () => {
    TestBed.configureTestingModule({ providers: [provideTodayFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(TodayStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideTodayFakes({ routes: [routeMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(RouteRepositoryFake).getRoutes()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideTodayFakes()] });
    TestBed.inject(RouteRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(RouteRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
