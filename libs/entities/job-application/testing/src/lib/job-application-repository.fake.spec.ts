import { TestBed } from '@angular/core/testing';
import { JobApplicationRepository } from '@marketplace/entities/job-application/data-access';
import { readJobApplication } from '@marketplace/entities/job-application/model';
import {
  JobApplicationRepositoryFake,
  provideJobApplicationRepositoryFake,
} from './job-application-repository.fake';
import { jobApplicationMother } from './job-application.mother';

describe(JobApplicationRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createJobApplicationRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createJobApplicationRepositoryFake();

    const created = await repository.create(jobApplicationMother.build());

    expect(fake.getJobApplications()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createJobApplicationRepositoryFake();
    fake.setJobApplications([jobApplicationMother.build({ status: 'new' })]);

    await expect(
      repository.change('demo:1', { status: 'interview' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'screening' }),
    ).toMatchObject({ status: 'screening' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createJobApplicationRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createJobApplicationRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('jobApplicationMother', () => {
  it('makes complete ones that all differ', () => {
    const all = jobApplicationMother.list(12);

    expect(all.map(readJobApplication)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createJobApplicationRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideJobApplicationRepositoryFake()],
  });
  const fake = TestBed.inject(JobApplicationRepositoryFake);
  fake.setJobApplications(jobApplicationMother.list(5));
  return { fake, repository: TestBed.inject(JobApplicationRepository) };
}
