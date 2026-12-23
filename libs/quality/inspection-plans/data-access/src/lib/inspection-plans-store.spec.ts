import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideCategoryRepositoryFake } from '@marketplace/entities/category/testing';
import {
  PlanRepositoryFake,
  planMother,
  providePlanRepositoryFake,
} from '@marketplace/entities/plan/testing';
import { InspectionPlansStore } from './inspection-plans-store';

describe(InspectionPlansStore, () => {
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

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path =
      'markets/wheels/settings/quality/inspection-plans/sample-size-rules';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('sample-size-rules'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('sample-size-rules', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        providePlanRepositoryFake(),
        provideCategoryRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(InspectionPlansStore),
      api: TestBed.inject(ApiClientFake),
      chosenPlanFake: TestBed.inject(PlanRepositoryFake),
    };
  }
});
