import { TestBed } from '@angular/core/testing';
import { FormRepository } from '@marketplace/entities/form/data-access';
import { readForm } from '@marketplace/entities/form/model';
import {
  FormRepositoryFake,
  provideFormRepositoryFake,
} from './form-repository.fake';
import { formMother } from './form.mother';

describe(FormRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createFormRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createFormRepositoryFake();

    const created = await repository.create(formMother.build());

    expect(fake.getForms()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createFormRepositoryFake();
    fake.setForms([formMother.build({ status: 'draft' })]);

    await expect(
      repository.change('demo:1', { status: 'closed' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(await repository.change('demo:1', { status: 'open' })).toMatchObject(
      { status: 'open' },
    );
  });

  it('fails on request', async () => {
    const { repository, fake } = createFormRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createFormRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('formMother', () => {
  it('makes complete ones that all differ', () => {
    const all = formMother.list(12);

    expect(all.map(readForm)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createFormRepositoryFake() {
  TestBed.configureTestingModule({ providers: [provideFormRepositoryFake()] });
  const fake = TestBed.inject(FormRepositoryFake);
  fake.setForms(formMother.list(5));
  return { fake, repository: TestBed.inject(FormRepository) };
}
