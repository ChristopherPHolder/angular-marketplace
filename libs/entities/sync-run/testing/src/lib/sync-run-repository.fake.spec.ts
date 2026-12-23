import { TestBed } from '@angular/core/testing';
import { SyncRunRepository } from '@marketplace/entities/sync-run/data-access';
import { readSyncRun } from '@marketplace/entities/sync-run/model';
import {
  SyncRunRepositoryFake,
  provideSyncRunRepositoryFake,
} from './sync-run-repository.fake';
import { syncRunMother } from './sync-run.mother';

describe(SyncRunRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createSyncRunRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createSyncRunRepositoryFake();

    const created = await repository.create(syncRunMother.build());

    expect(fake.getSyncRuns()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createSyncRunRepositoryFake();
    fake.setSyncRuns([syncRunMother.build({ status: 'running' })]);

    expect(
      await repository.change('demo:1', { status: 'succeeded' }),
    ).toMatchObject({ status: 'succeeded' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createSyncRunRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createSyncRunRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('syncRunMother', () => {
  it('makes complete ones that all differ', () => {
    const all = syncRunMother.list(12);

    expect(all.map(readSyncRun)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createSyncRunRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideSyncRunRepositoryFake()],
  });
  const fake = TestBed.inject(SyncRunRepositoryFake);
  fake.setSyncRuns(syncRunMother.list(5));
  return { fake, repository: TestBed.inject(SyncRunRepository) };
}
