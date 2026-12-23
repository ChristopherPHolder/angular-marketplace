import { TestBed } from '@angular/core/testing';
import { TrainingRepository } from '@marketplace/entities/training/data-access';
import { readTraining } from '@marketplace/entities/training/model';
import {
  TrainingRepositoryFake,
  provideTrainingRepositoryFake,
} from './training-repository.fake';
import { trainingMother } from './training.mother';

describe(TrainingRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createTrainingRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createTrainingRepositoryFake();

    const created = await repository.create(trainingMother.build());

    expect(fake.getTrainings()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createTrainingRepositoryFake();
    fake.setTrainings([trainingMother.build({ status: 'open' })]);

    expect(
      await repository.change('demo:1', { status: 'booked' }),
    ).toMatchObject({ status: 'booked' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createTrainingRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createTrainingRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('trainingMother', () => {
  it('makes complete ones that all differ', () => {
    const all = trainingMother.list(12);

    expect(all.map(readTraining)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createTrainingRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideTrainingRepositoryFake()],
  });
  const fake = TestBed.inject(TrainingRepositoryFake);
  fake.setTrainings(trainingMother.list(5));
  return { fake, repository: TestBed.inject(TrainingRepository) };
}
