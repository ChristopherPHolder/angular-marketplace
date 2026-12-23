import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ArticleRepositoryFake,
  articleMother,
  provideArticleRepositoryFake,
} from '@marketplace/entities/article/testing';
import { provideMediaAssetRepositoryFake } from '@marketplace/entities/media-asset/testing';
import { SocialPostsStore } from './social-posts-store';

describe(SocialPostsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, articleFake } = createStore();
    articleFake.setArticles(articleMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(articleMother.build({ status: 'draft' })),
    ).toContainEqual({ value: 'published', label: 'Publish' });
  });

  it('takes a step', async () => {
    const { store, articleFake } = createStore();
    const article = articleMother.build({ status: 'draft' });
    articleFake.setArticles([article]);

    await expect(store.move(article, 'published')).resolves.toMatchObject({
      status: 'published',
    });

    expect(articleFake.getArticles()).toMatchObject([{ status: 'published' }]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideArticleRepositoryFake(),
        provideMediaAssetRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(SocialPostsStore),
      articleFake: TestBed.inject(ArticleRepositoryFake),
    };
  }
});
