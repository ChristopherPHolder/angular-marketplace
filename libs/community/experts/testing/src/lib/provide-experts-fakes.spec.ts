import { TestBed } from '@angular/core/testing';
import { ExpertsStore } from '@marketplace/community/experts/data-access';
import { QuestionRepository } from '@marketplace/entities/question/data-access';
import {
  QuestionRepositoryFake,
  questionMother,
} from '@marketplace/entities/question/testing';
import { provideExpertsFakes } from './provide-experts-fakes';

describe(provideExpertsFakes, () => {
  it('starts with a few questions', async () => {
    TestBed.configureTestingModule({ providers: [provideExpertsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ExpertsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideExpertsFakes({
          questions: [questionMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(QuestionRepositoryFake).getQuestions()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideExpertsFakes()] });
    TestBed.inject(QuestionRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(QuestionRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
