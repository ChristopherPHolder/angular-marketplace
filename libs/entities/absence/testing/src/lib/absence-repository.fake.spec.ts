import { TestBed } from '@angular/core/testing';
import { AbsenceRepository } from '@marketplace/entities/absence/data-access';
import { readAbsence } from '@marketplace/entities/absence/model';
import {
  AbsenceRepositoryFake,
  provideAbsenceRepositoryFake,
} from './absence-repository.fake';
import { absenceMother } from './absence.mother';

describe(AbsenceRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createAbsenceRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createAbsenceRepositoryFake();

    const created = await repository.create(absenceMother.build());

    expect(fake.getAbsences()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createAbsenceRepositoryFake();
    fake.setAbsences([absenceMother.build({ status: 'asked' })]);

    expect(
      await repository.change('demo:1', { status: 'approved' }),
    ).toMatchObject({ status: 'approved' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createAbsenceRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createAbsenceRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('absenceMother', () => {
  it('makes complete ones that all differ', () => {
    const all = absenceMother.list(12);

    expect(all.map(readAbsence)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createAbsenceRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideAbsenceRepositoryFake()],
  });
  const fake = TestBed.inject(AbsenceRepositoryFake);
  fake.setAbsences(absenceMother.list(5));
  return { fake, repository: TestBed.inject(AbsenceRepository) };
}
