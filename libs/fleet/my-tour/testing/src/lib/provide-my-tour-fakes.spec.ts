import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { RouteRepository } from '@marketplace/entities/route/data-access';
import {
  RouteRepositoryFake,
  routeMother,
} from '@marketplace/entities/route/testing';
import { MyTourStore } from '@marketplace/fleet/my-tour/data-access';
import { provideMyTourFakes } from './provide-my-tour-fakes';

describe(provideMyTourFakes, () => {
  it('starts with a few rounds', async () => {
    TestBed.configureTestingModule({
      providers: [provideMyTourFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(MyTourStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideMyTourFakes({ routes: [routeMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(RouteRepositoryFake).getRoutes()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideMyTourFakes()] });
    TestBed.inject(RouteRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(RouteRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
