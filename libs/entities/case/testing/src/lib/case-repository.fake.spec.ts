import { TestBed } from '@angular/core/testing';
import { CaseRepository } from '@marketplace/entities/case/data-access';
import { readCase } from '@marketplace/entities/case/model';
import {
  CaseRepositoryFake,
  provideCaseRepositoryFake,
} from './case-repository.fake';
import { caseMother } from './case.mother';

describe(CaseRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createCaseRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createCaseRepositoryFake();

    const created = await repository.create(caseMother.build());

    expect(fake.getCases()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createCaseRepositoryFake();
    fake.setCases([caseMother.build({ status: 'new' })]);

    await expect(
      repository.change('demo:1', { status: 'waiting' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(await repository.change('demo:1', { status: 'open' })).toMatchObject(
      { status: 'open' },
    );
  });

  it('fails on request', async () => {
    const { repository, fake } = createCaseRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createCaseRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('caseMother', () => {
  it('makes complete ones that all differ', () => {
    const all = caseMother.list(12);

    expect(all.map(readCase)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createCaseRepositoryFake() {
  TestBed.configureTestingModule({ providers: [provideCaseRepositoryFake()] });
  const fake = TestBed.inject(CaseRepositoryFake);
  fake.setCases(caseMother.list(5));
  return { fake, repository: TestBed.inject(CaseRepository) };
}
