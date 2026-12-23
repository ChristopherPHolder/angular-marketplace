import { TestBed } from '@angular/core/testing';
import { TranslationDeskStore } from '@marketplace/content/translation-desk/data-access';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ArticleRepository } from '@marketplace/entities/article/data-access';
import {
  ArticleRepositoryFake,
  articleMother,
} from '@marketplace/entities/article/testing';
import { provideTranslationDeskFakes } from './provide-translation-desk-fakes';

describe(provideTranslationDeskFakes, () => {
  it('starts with a few articles', async () => {
    TestBed.configureTestingModule({
      providers: [provideTranslationDeskFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(TranslationDeskStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideTranslationDeskFakes({
          articles: [articleMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ArticleRepositoryFake).getArticles()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideTranslationDeskFakes()],
    });
    TestBed.inject(ArticleRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ArticleRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
