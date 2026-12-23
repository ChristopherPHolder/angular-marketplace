import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ExperimentRepository } from '@marketplace/entities/experiment/data-access';
import {
  ExperimentRepositoryFake,
  experimentMother,
} from '@marketplace/entities/experiment/testing';
import { SimulationStore } from '@marketplace/rules-engine/simulation/data-access';
import { provideSimulationFakes } from './provide-simulation-fakes';

describe(provideSimulationFakes, () => {
  it('starts with a few experiments', async () => {
    TestBed.configureTestingModule({
      providers: [provideSimulationFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(SimulationStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideSimulationFakes({
          experiments: [experimentMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(ExperimentRepositoryFake).getExperiments(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideSimulationFakes()] });
    TestBed.inject(ExperimentRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ExperimentRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
