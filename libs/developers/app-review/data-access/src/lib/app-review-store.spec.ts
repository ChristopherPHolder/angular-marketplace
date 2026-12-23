import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  AppRepositoryFake,
  appMother,
  provideAppRepositoryFake,
} from '@marketplace/entities/app/testing';
import { AppReviewStore } from './app-review-store';

describe(AppReviewStore, () => {
  it('lists again after something was removed', async () => {
    const { store, appFake } = createStore();
    appFake.setApps(appMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(store.steps(appMother.build({ status: 'review' }))).toContainEqual({
      value: 'live',
      label: 'Put it online',
    });
    expect(store.steps(appMother.build({ status: 'draft' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, appFake } = createStore();
    const app = appMother.build({ status: 'review' });
    appFake.setApps([app]);

    await expect(store.move(app, 'live')).resolves.toMatchObject({
      status: 'live',
    });

    expect(appFake.getApps()).toMatchObject([{ status: 'live' }]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideAppRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(AppReviewStore),
      appFake: TestBed.inject(AppRepositoryFake),
    };
  }
});
