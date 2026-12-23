import { TestBed } from '@angular/core/testing';
import { TrainingRepository } from '@marketplace/entities/training/data-access';
import {
  TrainingRepositoryFake,
  trainingMother,
} from '@marketplace/entities/training/testing';
import { TrainingStore } from '@marketplace/staff/training/data-access';
import { provideTrainingFakes } from './provide-training-fakes';

describe(provideTrainingFakes, () => {
  it('starts with a few trainings', async () => {
    TestBed.configureTestingModule({ providers: [provideTrainingFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(TrainingStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideTrainingFakes({
          trainings: [trainingMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(TrainingRepositoryFake).getTrainings()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideTrainingFakes()] });
    TestBed.inject(TrainingRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(TrainingRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
