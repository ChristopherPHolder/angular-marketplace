import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ArticleRepository } from '@marketplace/entities/article/data-access';
import {
  ArticleRepositoryFake,
  articleMother,
} from '@marketplace/entities/article/testing';
import { LessonsStore } from '@marketplace/projects/lessons/data-access';
import { provideLessonsFakes } from './provide-lessons-fakes';

describe(provideLessonsFakes, () => {
  it('starts with a few articles', async () => {
    TestBed.configureTestingModule({
      providers: [provideLessonsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(LessonsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideLessonsFakes({
          articles: [articleMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ArticleRepositoryFake).getArticles()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideLessonsFakes()] });
    TestBed.inject(ArticleRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ArticleRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
