import { TestBed } from '@angular/core/testing';
import { ExperimentRepository } from '@marketplace/entities/experiment/data-access';
import { readExperiment } from '@marketplace/entities/experiment/model';
import {
  ExperimentRepositoryFake,
  provideExperimentRepositoryFake,
} from './experiment-repository.fake';
import { experimentMother } from './experiment.mother';

describe(ExperimentRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createExperimentRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createExperimentRepositoryFake();

    const created = await repository.create(experimentMother.build());

    expect(fake.getExperiments()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createExperimentRepositoryFake();
    fake.setExperiments([experimentMother.build({ status: 'draft' })]);

    await expect(
      repository.change('demo:1', { status: 'paused' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'running' }),
    ).toMatchObject({ status: 'running' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createExperimentRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createExperimentRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('experimentMother', () => {
  it('makes complete ones that all differ', () => {
    const all = experimentMother.list(12);

    expect(all.map(readExperiment)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createExperimentRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideExperimentRepositoryFake()],
  });
  const fake = TestBed.inject(ExperimentRepositoryFake);
  fake.setExperiments(experimentMother.list(5));
  return { fake, repository: TestBed.inject(ExperimentRepository) };
}
