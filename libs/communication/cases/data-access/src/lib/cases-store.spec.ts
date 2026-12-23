import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import {
  CaseRepositoryFake,
  caseMother,
  provideCaseRepositoryFake,
} from '@marketplace/entities/case/testing';
import { provideGuideRepositoryFake } from '@marketplace/entities/guide/testing';
import { CasesStore } from './cases-store';

describe(CasesStore, () => {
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

  it('tells others about a new one', async () => {
    const { store } = createStore();

    await store.open(caseMother.build());

    expect(TestBed.inject(Notifications).open()).toMatchObject([
      { topic: 'case.opened' },
    ]);
  });

  it('loads again when it hears something', async () => {
    const { store, supportCaseFake } = createStore();
    supportCaseFake.setCases(caseMother.list(1));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(1);

    supportCaseFake.setCases(caseMother.list(2));
    TestBed.inject(Notifications).push({
      topic: 'case.answered',
      text: 'Something happened',
    });

    await expect.poll(() => page.value()?.total).toBe(2);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideCaseRepositoryFake(),
        provideGuideRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(CasesStore),
      supportCaseFake: TestBed.inject(CaseRepositoryFake),
    };
  }
});
