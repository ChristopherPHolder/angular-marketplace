import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  CaseRepositoryFake,
  caseMother,
  provideCaseRepositoryFake,
} from '@marketplace/entities/case/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { PrivacyRequestsStore } from './privacy-requests-store';

describe(PrivacyRequestsStore, () => {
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
      value: 'open',
      label: 'Open again',
    });
    expect(store.steps(caseMother.build({ status: 'closed' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, supportCaseFake } = createStore();
    const supportCase = caseMother.build({ status: 'new' });
    supportCaseFake.setCases([supportCase]);

    await expect(store.move(supportCase, 'open')).resolves.toMatchObject({
      status: 'open',
    });

    expect(supportCaseFake.getCases()).toMatchObject([{ status: 'open' }]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideCaseRepositoryFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(PrivacyRequestsStore),
      supportCaseFake: TestBed.inject(CaseRepositoryFake),
    };
  }
});
