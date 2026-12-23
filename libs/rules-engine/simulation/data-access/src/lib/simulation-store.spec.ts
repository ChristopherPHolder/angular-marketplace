import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideBusinessRuleRepositoryFake } from '@marketplace/entities/business-rule/testing';
import {
  ExperimentRepositoryFake,
  experimentMother,
  provideExperimentRepositoryFake,
} from '@marketplace/entities/experiment/testing';
import { SimulationStore } from './simulation-store';

describe(SimulationStore, () => {
  it('lists again after something was removed', async () => {
    const { store, experimentFake } = createStore();
    experimentFake.setExperiments(experimentMother.list(3));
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
      store.steps(experimentMother.build({ status: 'draft' })),
    ).toContainEqual({ value: 'running', label: 'Start' });
    expect(store.steps(experimentMother.build({ status: 'running' }))).toEqual(
      [],
    );
  });

  it('takes a step', async () => {
    const { store, experimentFake } = createStore();
    const experiment = experimentMother.build({ status: 'draft' });
    experimentFake.setExperiments([experiment]);

    await expect(store.move(experiment, 'running')).resolves.toMatchObject({
      status: 'running',
    });

    expect(experimentFake.getExperiments()).toMatchObject([
      { status: 'running' },
    ]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('run-a-simulation', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'rules-engine/simulation/run-a-simulation',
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
        provideExperimentRepositoryFake(),
        provideBusinessRuleRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(SimulationStore),
      api: TestBed.inject(ApiClientFake),
      experimentFake: TestBed.inject(ExperimentRepositoryFake),
    };
  }
});
