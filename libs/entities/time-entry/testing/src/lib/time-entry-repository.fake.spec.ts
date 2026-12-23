import { TestBed } from '@angular/core/testing';
import { TimeEntryRepository } from '@marketplace/entities/time-entry/data-access';
import { readTimeEntry } from '@marketplace/entities/time-entry/model';
import {
  TimeEntryRepositoryFake,
  provideTimeEntryRepositoryFake,
} from './time-entry-repository.fake';
import { timeEntryMother } from './time-entry.mother';

describe(TimeEntryRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createTimeEntryRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createTimeEntryRepositoryFake();

    const created = await repository.create(timeEntryMother.build());

    expect(fake.getTimeEntries()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createTimeEntryRepositoryFake();
    fake.setTimeEntries([timeEntryMother.build({ status: 'running' })]);

    await expect(
      repository.change('demo:1', { status: 'approved' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'recorded' }),
    ).toMatchObject({ status: 'recorded' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createTimeEntryRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createTimeEntryRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('timeEntryMother', () => {
  it('makes complete ones that all differ', () => {
    const all = timeEntryMother.list(12);

    expect(all.map(readTimeEntry)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createTimeEntryRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideTimeEntryRepositoryFake()],
  });
  const fake = TestBed.inject(TimeEntryRepositoryFake);
  fake.setTimeEntries(timeEntryMother.list(5));
  return { fake, repository: TestBed.inject(TimeEntryRepository) };
}
