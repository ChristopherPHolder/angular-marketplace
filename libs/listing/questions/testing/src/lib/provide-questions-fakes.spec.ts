import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { QuestionRepository } from '@marketplace/entities/question/data-access';
import {
  QuestionRepositoryFake,
  questionMother,
} from '@marketplace/entities/question/testing';
import { QuestionsStore } from '@marketplace/listing/questions/data-access';
import { provideQuestionsFakes } from './provide-questions-fakes';

describe(provideQuestionsFakes, () => {
  it('starts with a few questions', async () => {
    TestBed.configureTestingModule({
      providers: [provideQuestionsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(QuestionsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideQuestionsFakes({
          questions: [questionMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(QuestionRepositoryFake).getQuestions()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideQuestionsFakes()] });
    TestBed.inject(QuestionRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(QuestionRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
