import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  CaseRepositoryFake,
  caseMother,
  provideCaseRepositoryFake,
} from '@marketplace/entities/case/testing';
import { provideOrderRepositoryFake } from '@marketplace/entities/order/testing';
import { ExceptionsStore } from './exceptions-store';

describe(ExceptionsStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, supportCaseFake } = createStore();
    supportCaseFake.setCases(caseMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.cases(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.cases(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideCaseRepositoryFake(),
        provideOrderRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ExceptionsStore),
      supportCaseFake: TestBed.inject(CaseRepositoryFake),
    };
  }
});
