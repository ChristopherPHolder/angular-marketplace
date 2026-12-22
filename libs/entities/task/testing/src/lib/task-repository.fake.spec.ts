import { TestBed } from '@angular/core/testing';
import { TaskRepository } from '@marketplace/entities/task/data-access';
import { readTask } from '@marketplace/entities/task/model';
import {
  TaskRepositoryFake,
  provideTaskRepositoryFake,
} from './task-repository.fake';
import { taskMother } from './task.mother';

describe(TaskRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createTaskRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createTaskRepositoryFake();

    const created = await repository.create(taskMother.build());

    expect(fake.getTasks()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createTaskRepositoryFake();
    fake.setTasks([taskMother.build({ status: 'open' })]);

    await expect(
      repository.change('demo:1', { status: 'waiting' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'doing' }),
    ).toMatchObject({ status: 'doing' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createTaskRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createTaskRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('taskMother', () => {
  it('makes complete ones that all differ', () => {
    const all = taskMother.list(12);

    expect(all.map(readTask)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createTaskRepositoryFake() {
  TestBed.configureTestingModule({ providers: [provideTaskRepositoryFake()] });
  const fake = TestBed.inject(TaskRepositoryFake);
  fake.setTasks(taskMother.list(5));
  return { fake, repository: TestBed.inject(TaskRepository) };
}
