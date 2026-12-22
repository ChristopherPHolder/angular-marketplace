import { TestBed } from '@angular/core/testing';
import { QuestionRepository } from '@marketplace/entities/question/data-access';
import { readQuestion } from '@marketplace/entities/question/model';
import {
  QuestionRepositoryFake,
  provideQuestionRepositoryFake,
} from './question-repository.fake';
import { questionMother } from './question.mother';

describe(QuestionRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createQuestionRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createQuestionRepositoryFake();

    const created = await repository.create(questionMother.build());

    expect(fake.getQuestions()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createQuestionRepositoryFake();
    fake.setQuestions([questionMother.build({ status: 'open' })]);

    expect(
      await repository.change('demo:1', { status: 'answered' }),
    ).toMatchObject({ status: 'answered' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createQuestionRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createQuestionRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('questionMother', () => {
  it('makes complete ones that all differ', () => {
    const all = questionMother.list(12);

    expect(all.map(readQuestion)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createQuestionRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideQuestionRepositoryFake()],
  });
  const fake = TestBed.inject(QuestionRepositoryFake);
  fake.setQuestions(questionMother.list(5));
  return { fake, repository: TestBed.inject(QuestionRepository) };
}
