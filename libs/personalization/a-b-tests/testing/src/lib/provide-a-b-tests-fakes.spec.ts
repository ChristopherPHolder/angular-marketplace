import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ExperimentRepository } from '@marketplace/entities/experiment/data-access';
import {
  ExperimentRepositoryFake,
  experimentMother,
} from '@marketplace/entities/experiment/testing';
import { ABTestsStore } from '@marketplace/personalization/a-b-tests/data-access';
import { provideABTestsFakes } from './provide-a-b-tests-fakes';

describe(provideABTestsFakes, () => {
  it('starts with a few experiments', async () => {
    TestBed.configureTestingModule({
      providers: [provideABTestsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ABTestsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideABTestsFakes({
          experiments: [experimentMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(ExperimentRepositoryFake).getExperiments(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideABTestsFakes()] });
    TestBed.inject(ExperimentRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ExperimentRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
