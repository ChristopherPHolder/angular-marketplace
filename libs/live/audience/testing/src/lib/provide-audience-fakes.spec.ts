import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { QuestionRepository } from '@marketplace/entities/question/data-access';
import {
  QuestionRepositoryFake,
  questionMother,
} from '@marketplace/entities/question/testing';
import { AudienceStore } from '@marketplace/live/audience/data-access';
import { provideAudienceFakes } from './provide-audience-fakes';

describe(provideAudienceFakes, () => {
  it('starts with a few questions', async () => {
    TestBed.configureTestingModule({
      providers: [provideAudienceFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(AudienceStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideAudienceFakes({
          questions: [questionMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(QuestionRepositoryFake).getQuestions()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideAudienceFakes()] });
    TestBed.inject(QuestionRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(QuestionRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
