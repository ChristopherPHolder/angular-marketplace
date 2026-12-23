import { TestBed } from '@angular/core/testing';
import { ExperimentRepository } from '@marketplace/entities/experiment/data-access';
import {
  ExperimentRepositoryFake,
  experimentMother,
} from '@marketplace/entities/experiment/testing';
import { provideSimulationFakes } from './provide-simulation-fakes';

describe(provideSimulationFakes, () => {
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
