import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  PlanRepositoryFake,
  planMother,
  providePlanRepositoryFake,
} from '@marketplace/entities/plan/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { TiersProgramStore } from './tiers-program-store';

describe(TiersProgramStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, planFake } = createStore();
    planFake.setPlans(planMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.plans(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.plans(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        providePlanRepositoryFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(TiersProgramStore),
      planFake: TestBed.inject(PlanRepositoryFake),
    };
  }
});
