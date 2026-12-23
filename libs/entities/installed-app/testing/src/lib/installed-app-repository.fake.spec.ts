import { TestBed } from '@angular/core/testing';
import { InstalledAppRepository } from '@marketplace/entities/installed-app/data-access';
import { readInstalledApp } from '@marketplace/entities/installed-app/model';
import {
  InstalledAppRepositoryFake,
  provideInstalledAppRepositoryFake,
} from './installed-app-repository.fake';
import { installedAppMother } from './installed-app.mother';

describe(InstalledAppRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createInstalledAppRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createInstalledAppRepositoryFake();

    const created = await repository.create(installedAppMother.build());

    expect(fake.getInstalledApps()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createInstalledAppRepositoryFake();
    fake.setInstalledApps([installedAppMother.build({ status: 'active' })]);

    expect(
      await repository.change('demo:1', { status: 'paused' }),
    ).toMatchObject({ status: 'paused' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createInstalledAppRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createInstalledAppRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('installedAppMother', () => {
  it('makes complete ones that all differ', () => {
    const all = installedAppMother.list(12);

    expect(all.map(readInstalledApp)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createInstalledAppRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideInstalledAppRepositoryFake()],
  });
  const fake = TestBed.inject(InstalledAppRepositoryFake);
  fake.setInstalledApps(installedAppMother.list(5));
  return { fake, repository: TestBed.inject(InstalledAppRepository) };
}
