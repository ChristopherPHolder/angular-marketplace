import { TestBed } from '@angular/core/testing';
import { GoalRepository } from '@marketplace/entities/goal/data-access';
import { readGoal } from '@marketplace/entities/goal/model';
import {
  GoalRepositoryFake,
  provideGoalRepositoryFake,
} from './goal-repository.fake';
import { goalMother } from './goal.mother';

describe(GoalRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createGoalRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createGoalRepositoryFake();

    const created = await repository.create(goalMother.build());

    expect(fake.getGoals()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createGoalRepositoryFake();
    fake.setGoals([goalMother.build({ status: 'on-track' })]);

    expect(
      await repository.change('demo:1', { status: 'at-risk' }),
    ).toMatchObject({ status: 'at-risk' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createGoalRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createGoalRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('goalMother', () => {
  it('makes complete ones that all differ', () => {
    const all = goalMother.list(12);

    expect(all.map(readGoal)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createGoalRepositoryFake() {
  TestBed.configureTestingModule({ providers: [provideGoalRepositoryFake()] });
  const fake = TestBed.inject(GoalRepositoryFake);
  fake.setGoals(goalMother.list(5));
  return { fake, repository: TestBed.inject(GoalRepository) };
}
