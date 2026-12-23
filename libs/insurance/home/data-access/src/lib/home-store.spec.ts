import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideClaimRepositoryFake } from '@marketplace/entities/claim/testing';
import {
  CoverRepositoryFake,
  coverMother,
  provideCoverRepositoryFake,
} from '@marketplace/entities/cover/testing';
import { HomeStore } from './home-store';

describe(HomeStore, () => {
  it('lists again after something was removed', async () => {
    const { store, coverFake } = createStore();
    coverFake.setCovers(coverMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(store.steps(coverMother.build({ status: 'quoted' }))).toContainEqual(
      { value: 'active', label: 'Make active' },
    );
    expect(store.steps(coverMother.build({ status: 'cancelled' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, coverFake } = createStore();
    const cover = coverMother.build({ status: 'quoted' });
    coverFake.setCovers([cover]);

    await expect(store.move(cover, 'active')).resolves.toMatchObject({
      status: 'active',
    });

    expect(coverFake.getCovers()).toMatchObject([{ status: 'active' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('issue-a-cover', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'insurance/home/issue-a-cover',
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
        provideCoverRepositoryFake(),
        provideClaimRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(HomeStore),
      api: TestBed.inject(ApiClientFake),
      coverFake: TestBed.inject(CoverRepositoryFake),
    };
  }
});
