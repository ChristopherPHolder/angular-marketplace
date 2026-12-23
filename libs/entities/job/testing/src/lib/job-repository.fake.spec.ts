import { TestBed } from '@angular/core/testing';
import { JobRepository } from '@marketplace/entities/job/data-access';
import { readJob } from '@marketplace/entities/job/model';
import {
  JobRepositoryFake,
  provideJobRepositoryFake,
} from './job-repository.fake';
import { jobMother } from './job.mother';

describe(JobRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createJobRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createJobRepositoryFake();

    const created = await repository.create(jobMother.build());

    expect(fake.getJobs()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createJobRepositoryFake();
    fake.setJobs([jobMother.build({ status: 'draft' })]);

    await expect(
      repository.change('demo:1', { status: 'paused' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(await repository.change('demo:1', { status: 'open' })).toMatchObject(
      { status: 'open' },
    );
  });

  it('fails on request', async () => {
    const { repository, fake } = createJobRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createJobRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('jobMother', () => {
  it('makes complete ones that all differ', () => {
    const all = jobMother.list(12);

    expect(all.map(readJob)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createJobRepositoryFake() {
  TestBed.configureTestingModule({ providers: [provideJobRepositoryFake()] });
  const fake = TestBed.inject(JobRepositoryFake);
  fake.setJobs(jobMother.list(5));
  return { fake, repository: TestBed.inject(JobRepository) };
}
