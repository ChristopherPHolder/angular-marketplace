import { TestBed } from '@angular/core/testing';
import { ShiftRepository } from '@marketplace/entities/shift/data-access';
import { readShift } from '@marketplace/entities/shift/model';
import {
  ShiftRepositoryFake,
  provideShiftRepositoryFake,
} from './shift-repository.fake';
import { shiftMother } from './shift.mother';

describe(ShiftRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createShiftRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createShiftRepositoryFake();

    const created = await repository.create(shiftMother.build());

    expect(fake.getShifts()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createShiftRepositoryFake();
    fake.setShifts([shiftMother.build({ status: 'open' })]);

    await expect(
      repository.change('demo:1', { status: 'confirmed' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'planned' }),
    ).toMatchObject({ status: 'planned' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createShiftRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createShiftRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('shiftMother', () => {
  it('makes complete ones that all differ', () => {
    const all = shiftMother.list(12);

    expect(all.map(readShift)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createShiftRepositoryFake() {
  TestBed.configureTestingModule({ providers: [provideShiftRepositoryFake()] });
  const fake = TestBed.inject(ShiftRepositoryFake);
  fake.setShifts(shiftMother.list(5));
  return { fake, repository: TestBed.inject(ShiftRepository) };
}
