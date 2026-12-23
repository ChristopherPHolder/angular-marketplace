import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  PlanRepositoryFake,
  planMother,
  providePlanRepositoryFake,
} from '@marketplace/entities/plan/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { MembershipsStore } from './memberships-store';

describe(MembershipsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, chosenPlanFake } = createStore();
    chosenPlanFake.setPlans(planMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('counts the ones that fit', async () => {
    const { store, chosenPlanFake } = createStore();
    chosenPlanFake.setPlans(planMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'move-members-between-tiers',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'recurring/memberships/move-members-between-tiers',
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
        providePlanRepositoryFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(MembershipsStore),
      api: TestBed.inject(ApiClientFake),
      chosenPlanFake: TestBed.inject(PlanRepositoryFake),
    };
  }
});
