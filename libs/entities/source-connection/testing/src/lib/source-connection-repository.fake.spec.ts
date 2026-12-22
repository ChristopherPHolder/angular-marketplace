import { TestBed } from '@angular/core/testing';
import { SourceConnectionRepository } from '@marketplace/entities/source-connection/data-access';
import { readSourceConnection } from '@marketplace/entities/source-connection/model';
import {
  SourceConnectionRepositoryFake,
  provideSourceConnectionRepositoryFake,
} from './source-connection-repository.fake';
import { sourceConnectionMother } from './source-connection.mother';

describe(SourceConnectionRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createSourceConnectionRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createSourceConnectionRepositoryFake();

    const created = await repository.create(sourceConnectionMother.build());

    expect(fake.getSourceConnections()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createSourceConnectionRepositoryFake();
    fake.setSourceConnections([
      sourceConnectionMother.build({ status: 'setup' }),
    ]);

    await expect(
      repository.change('demo:1', { status: 'failing' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'connected' }),
    ).toMatchObject({ status: 'connected' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createSourceConnectionRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createSourceConnectionRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('sourceConnectionMother', () => {
  it('makes complete ones that all differ', () => {
    const all = sourceConnectionMother.list(12);

    expect(all.map(readSourceConnection)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createSourceConnectionRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideSourceConnectionRepositoryFake()],
  });
  const fake = TestBed.inject(SourceConnectionRepositoryFake);
  fake.setSourceConnections(sourceConnectionMother.list(5));
  return { fake, repository: TestBed.inject(SourceConnectionRepository) };
}
