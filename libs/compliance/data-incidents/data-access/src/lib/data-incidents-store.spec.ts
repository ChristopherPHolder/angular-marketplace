import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  CaseRepositoryFake,
  caseMother,
  provideCaseRepositoryFake,
} from '@marketplace/entities/case/testing';
import { DataIncidentsStore } from './data-incidents-store';

describe(DataIncidentsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, supportCaseFake } = createStore();
    supportCaseFake.setCases(caseMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(store.steps(caseMother.build({ status: 'new' }))).toContainEqual({
      value: 'solved',
      label: 'Mark as solved',
    });
    expect(store.steps(caseMother.build({ status: 'closed' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, supportCaseFake } = createStore();
    const supportCase = caseMother.build({ status: 'new' });
    supportCaseFake.setCases([supportCase]);

    await expect(store.move(supportCase, 'solved')).resolves.toMatchObject({
      status: 'solved',
    });

    expect(supportCaseFake.getCases()).toMatchObject([{ status: 'solved' }]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideCaseRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(DataIncidentsStore),
      supportCaseFake: TestBed.inject(CaseRepositoryFake),
    };
  }
});
