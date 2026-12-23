import { TestBed } from '@angular/core/testing';
import { ArticleStore } from '@marketplace/content/articles/data-access';
import {
  ArticleSeed,
  article,
  provideArticleFakes,
} from './provide-article-fakes';

describe(provideArticleFakes, () => {
  it('has one draft, or the articles a test wants', async () => {
    expect(await titlesWith()).toEqual(['Winter tyres']);
  });

  it('knows only what the test told it', async () => {
    const articles = [article({ title: 'Lights' })];

    expect(await titlesWith({ articles })).toEqual(['Lights']);
  });

  it('is somebody who writes, unless the test takes that away', () => {
    TestBed.configureTestingModule({
      providers: [provideArticleFakes({ permissions: [] })],
    });

    expect(TestBed.inject(ArticleStore).canWrite()).toBe(false);
  });

  async function titlesWith(seed?: ArticleSeed) {
    TestBed.configureTestingModule({ providers: [provideArticleFakes(seed)] });
    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ArticleStore).list(),
    );
    await expect.poll(() => page.hasValue()).toBe(true);
    return page.value()?.items.map(({ title }) => title);
  }
});
