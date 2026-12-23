import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  GoalRepositoryFake,
  goalMother,
  provideGoalRepositoryFake,
} from '@marketplace/entities/goal/testing';
import { provideMetricRepositoryFake } from '@marketplace/entities/metric/testing';
import { RevenuePlanningStore } from './revenue-planning-store';

describe(RevenuePlanningStore, () => {
  it('lists again after something was removed', async () => {
    const { store, goalFake } = createStore();
    goalFake.setGoals(goalMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(goalMother.build({ status: 'on-track' })),
    ).toContainEqual({ value: 'at-risk', label: 'Mark as at risk' });
    expect(store.steps(goalMother.build({ status: 'reached' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, goalFake } = createStore();
    const goal = goalMother.build({ status: 'on-track' });
    goalFake.setGoals([goal]);

    await expect(store.move(goal, 'at-risk')).resolves.toMatchObject({
      status: 'at-risk',
    });

    expect(goalFake.getGoals()).toMatchObject([{ status: 'at-risk' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('model-a-scenario', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'commissions/revenue-planning/model-a-scenario',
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
        provideGoalRepositoryFake(),
        provideMetricRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(RevenuePlanningStore),
      api: TestBed.inject(ApiClientFake),
      goalFake: TestBed.inject(GoalRepositoryFake),
    };
  }
});
