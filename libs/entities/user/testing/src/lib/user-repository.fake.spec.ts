import { TestBed } from '@angular/core/testing';
import { UserRepository } from '@marketplace/entities/user/data-access';
import { readUser } from '@marketplace/entities/user/model';
import {
  UserRepositoryFake,
  provideUserRepositoryFake,
} from './user-repository.fake';
import { userMother } from './user.mother';

describe(UserRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createUserRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createUserRepositoryFake();

    const created = await repository.create(userMother.build());

    expect(fake.getUsers()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createUserRepositoryFake();
    fake.setUsers([userMother.build({ status: 'active' })]);

    await expect(
      repository.change('demo:1', { status: 'invited' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'blocked' }),
    ).toMatchObject({ status: 'blocked' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createUserRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createUserRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('userMother', () => {
  it('makes complete ones that all differ', () => {
    const all = userMother.list(12);

    expect(all.map(readUser)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createUserRepositoryFake() {
  TestBed.configureTestingModule({ providers: [provideUserRepositoryFake()] });
  const fake = TestBed.inject(UserRepositoryFake);
  fake.setUsers(userMother.list(5));
  return { fake, repository: TestBed.inject(UserRepository) };
}
