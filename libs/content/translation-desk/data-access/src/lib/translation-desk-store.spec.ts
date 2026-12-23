import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ArticleRepositoryFake,
  articleMother,
  provideArticleRepositoryFake,
} from '@marketplace/entities/article/testing';
import { TranslationDeskStore } from './translation-desk-store';

describe(TranslationDeskStore, () => {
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
    expect(store.steps(articleMother.build({ status: 'published' }))).toEqual(
      [],
    );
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

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path = 'markets/wheels/settings/content/translation-desk/glossary';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('glossary'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('glossary', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideArticleRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(TranslationDeskStore),
      api: TestBed.inject(ApiClientFake),
      articleFake: TestBed.inject(ArticleRepositoryFake),
    };
  }
});
