import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideBusinessRuleRepositoryFake } from '@marketplace/entities/business-rule/testing';
import {
  ExperimentRepositoryFake,
  experimentMother,
  provideExperimentRepositoryFake,
} from '@marketplace/entities/experiment/testing';
import { SimulationStore } from './simulation-store';

describe(SimulationStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, experimentFake } = createStore();
    experimentFake.setExperiments(experimentMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.experiments(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.experiments(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideExperimentRepositoryFake(),
        provideBusinessRuleRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(SimulationStore),
      experimentFake: TestBed.inject(ExperimentRepositoryFake),
    };
  }
});
