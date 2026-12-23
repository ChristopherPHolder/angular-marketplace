import { TestBed } from '@angular/core/testing';
import { Permissions } from '@marketplace/core/permissions/util';
import { ArticleRepository } from '@marketplace/entities/article/data-access';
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

    expect(TestBed.inject(Permissions).can('content.articles.manage')).toBe(
      false,
    );
  });

  async function titlesWith(seed?: ArticleSeed) {
    TestBed.configureTestingModule({ providers: [provideArticleFakes(seed)] });
    const { items } = await TestBed.inject(ArticleRepository).list();
    return items.map(({ title }) => title);
  }
});
