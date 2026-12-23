import { TestBed } from '@angular/core/testing';
import { ProjectRepository } from '@marketplace/entities/project/data-access';
import { readProject } from '@marketplace/entities/project/model';
import {
  ProjectRepositoryFake,
  provideProjectRepositoryFake,
} from './project-repository.fake';
import { projectMother } from './project.mother';

describe(ProjectRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createProjectRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createProjectRepositoryFake();

    const created = await repository.create(projectMother.build());

    expect(fake.getProjects()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createProjectRepositoryFake();
    fake.setProjects([projectMother.build({ status: 'planned' })]);

    await expect(
      repository.change('demo:1', { status: 'paused' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'running' }),
    ).toMatchObject({ status: 'running' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createProjectRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createProjectRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('projectMother', () => {
  it('makes complete ones that all differ', () => {
    const all = projectMother.list(12);

    expect(all.map(readProject)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createProjectRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideProjectRepositoryFake()],
  });
  const fake = TestBed.inject(ProjectRepositoryFake);
  fake.setProjects(projectMother.list(5));
  return { fake, repository: TestBed.inject(ProjectRepository) };
}
