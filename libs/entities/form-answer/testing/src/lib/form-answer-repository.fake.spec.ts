import { TestBed } from '@angular/core/testing';
import { FormAnswerRepository } from '@marketplace/entities/form-answer/data-access';
import { readFormAnswer } from '@marketplace/entities/form-answer/model';
import {
  FormAnswerRepositoryFake,
  provideFormAnswerRepositoryFake,
} from './form-answer-repository.fake';
import { formAnswerMother } from './form-answer.mother';

describe(FormAnswerRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createFormAnswerRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createFormAnswerRepositoryFake();

    const created = await repository.create(formAnswerMother.build());

    expect(fake.getFormAnswers()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createFormAnswerRepositoryFake();
    fake.setFormAnswers([formAnswerMother.build({ status: 'new' })]);

    expect(await repository.change('demo:1', { status: 'read' })).toMatchObject(
      { status: 'read' },
    );
  });

  it('fails on request', async () => {
    const { repository, fake } = createFormAnswerRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createFormAnswerRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('formAnswerMother', () => {
  it('makes complete ones that all differ', () => {
    const all = formAnswerMother.list(12);

    expect(all.map(readFormAnswer)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createFormAnswerRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideFormAnswerRepositoryFake()],
  });
  const fake = TestBed.inject(FormAnswerRepositoryFake);
  fake.setFormAnswers(formAnswerMother.list(5));
  return { fake, repository: TestBed.inject(FormAnswerRepository) };
}
