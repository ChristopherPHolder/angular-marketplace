import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ReleaseRepositoryFake,
  provideReleaseRepositoryFake,
  releaseMother,
} from '@marketplace/entities/release/testing';
import { provideSourceConnectionRepositoryFake } from '@marketplace/entities/source-connection/testing';
import { EnvironmentsStore } from './environments-store';

describe(EnvironmentsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, releaseFake } = createStore();
    releaseFake.setReleases(releaseMother.list(3));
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
      store.steps(releaseMother.build({ status: 'planned' })),
    ).toContainEqual({ value: 'rolling', label: 'undefined' });
    expect(store.steps(releaseMother.build({ status: 'rolled-back' }))).toEqual(
      [],
    );
  });

  it('takes a step', async () => {
    const { store, releaseFake } = createStore();
    const release = releaseMother.build({ status: 'planned' });
    releaseFake.setReleases([release]);

    await expect(store.move(release, 'rolling')).resolves.toMatchObject({
      status: 'rolling',
    });

    expect(releaseFake.getReleases()).toMatchObject([{ status: 'rolling' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'clone-an-environment',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'integrations/environments/clone-an-environment',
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
        provideReleaseRepositoryFake(),
        provideSourceConnectionRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(EnvironmentsStore),
      api: TestBed.inject(ApiClientFake),
      releaseFake: TestBed.inject(ReleaseRepositoryFake),
    };
  }
});
