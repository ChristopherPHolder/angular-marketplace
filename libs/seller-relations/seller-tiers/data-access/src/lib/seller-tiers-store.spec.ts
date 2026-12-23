import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideMetricRepositoryFake } from '@marketplace/entities/metric/testing';
import {
  PlanRepositoryFake,
  planMother,
  providePlanRepositoryFake,
} from '@marketplace/entities/plan/testing';
import { SellerTiersStore } from './seller-tiers-store';

describe(SellerTiersStore, () => {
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

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(store.steps(planMother.build({ status: 'draft' }))).toContainEqual({
      value: 'offered',
      label: 'Offer it',
    });
    expect(store.steps(planMother.build({ status: 'retired' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, chosenPlanFake } = createStore();
    const chosenPlan = planMother.build({ status: 'draft' });
    chosenPlanFake.setPlans([chosenPlan]);

    await expect(store.move(chosenPlan, 'offered')).resolves.toMatchObject({
      status: 'offered',
    });

    expect(chosenPlanFake.getPlans()).toMatchObject([{ status: 'offered' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'grant-a-level-exception',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'seller-relations/seller-tiers/grant-a-level-exception',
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
        provideMetricRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(SellerTiersStore),
      api: TestBed.inject(ApiClientFake),
      chosenPlanFake: TestBed.inject(PlanRepositoryFake),
    };
  }
});
